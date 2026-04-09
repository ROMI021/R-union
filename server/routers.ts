import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { 
  getAllMembers, 
  getMemberById, 
  getContributionsByMember, 
  getAidRequestsByMember, 
  getAidRequestsByStatus,
  getUnresolvedAlerts,
  getAidTypes,
  logAudit,
} from "./db";
import {
  getDashboardStats,
  calculateNkapScore,
  detectDuplicateAidRequest,
} from "./business-logic";
import { getDb } from "./db";
import { members, contributions, aidRequests, disbursements, alerts } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ DASHBOARD ============
  dashboard: router({
    getStats: protectedProcedure.query(async () => {
      return getDashboardStats();
    }),
  }),

  // ============ MEMBERS ============
  members: router({
    getAll: protectedProcedure.query(async () => {
      return getAllMembers();
    }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getMemberById(input.id);
      }),

    create: protectedProcedure
      .input(z.object({
        firstName: z.string(),
        lastName: z.string(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        idCardNumber: z.string(),
        sponsor: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const result = await db.insert(members).values({
          userId: ctx.user.id,
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email,
          phone: input.phone,
          idCardNumber: input.idCardNumber,
          sponsor: input.sponsor,
          status: "active",
        });

        await logAudit(ctx.user.id, "CREATE", "MEMBER", undefined, null, input);
        return { success: true };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        memberId: z.number(),
        status: z.enum(["active", "suspended", "removed"]),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const member = await getMemberById(input.memberId);
        if (!member) throw new Error("Member not found");

        await db.update(members)
          .set({ status: input.status })
          .where(eq(members.id, input.memberId));

        await logAudit(ctx.user.id, "UPDATE_STATUS", "MEMBER", input.memberId, { status: member.status }, { status: input.status });
        return { success: true };
      }),
  }),

  // ============ CONTRIBUTIONS ============
  contributions: router({
    getByMember: protectedProcedure
      .input(z.object({ memberId: z.number() }))
      .query(async ({ input }) => {
        return getContributionsByMember(input.memberId);
      }),

    create: protectedProcedure
      .input(z.object({
        memberId: z.number(),
        cashType: z.enum(["secours", "epargne"]),
        amount: z.number().positive(),
        dueDate: z.date(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const result = await db.insert(contributions).values({
          memberId: input.memberId,
          cashType: input.cashType,
          amount: input.amount.toString(),
          dueDate: input.dueDate,
          status: "pending",
        });

        await logAudit(ctx.user.id, "CREATE", "CONTRIBUTION", undefined, null, input);
        return { success: true };
      }),

    markAsPaid: protectedProcedure
      .input(z.object({
        contributionId: z.number(),
        paidDate: z.date(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        await db.update(contributions)
          .set({ status: "paid", paidDate: input.paidDate })
          .where(eq(contributions.id, input.contributionId));

        await logAudit(ctx.user.id, "MARK_PAID", "CONTRIBUTION", input.contributionId, null, { paidDate: input.paidDate });
        return { success: true };
      }),
  }),

  // ============ AID REQUESTS ============
  aidRequests: router({
    getByMember: protectedProcedure
      .input(z.object({ memberId: z.number() }))
      .query(async ({ input }) => {
        return getAidRequestsByMember(input.memberId);
      }),

    getByStatus: protectedProcedure
      .input(z.object({ status: z.string() }))
      .query(async ({ input }) => {
        return getAidRequestsByStatus(input.status);
      }),

    create: protectedProcedure
      .input(z.object({
        memberId: z.number(),
        aidTypeId: z.number(),
        amount: z.number().positive(),
        reason: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Vérifier les doublons
        const isDuplicate = await detectDuplicateAidRequest(input.memberId, input.aidTypeId);
        if (isDuplicate) {
          // Créer une alerte
          await db.insert(alerts).values({
            type: "duplicate_aid",
            memberId: input.memberId,
            message: `Demande d'aide en doublon détectée pour le membre ${input.memberId}`,
            severity: "high",
          });
        }

        const result = await db.insert(aidRequests).values({
          memberId: input.memberId,
          aidTypeId: input.aidTypeId,
          amount: input.amount.toString(),
          reason: input.reason,
          status: "submitted",
        });

        await logAudit(ctx.user.id, "CREATE", "AID_REQUEST", undefined, null, input);
        return { success: true };
      }),

    updateStatus: protectedProcedure
      .input(z.object({
        aidRequestId: z.number(),
        status: z.enum(["submitted", "verification", "approved", "rejected", "disbursed"]),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const updateData: any = {
          status: input.status,
        };

        if (input.status === "approved") {
          updateData.approvalDate = new Date();
          updateData.approvedBy = ctx.user.id;
        }

        if (input.notes) {
          updateData.verificationNotes = input.notes;
        }

        await db.update(aidRequests)
          .set(updateData)
          .where(eq(aidRequests.id, input.aidRequestId));

        await logAudit(ctx.user.id, "UPDATE_STATUS", "AID_REQUEST", input.aidRequestId, null, updateData);
        return { success: true };
      }),
  }),

  // ============ DISBURSEMENTS ============
  disbursements: router({
    create: protectedProcedure
      .input(z.object({
        aidRequestId: z.number(),
        memberId: z.number(),
        amount: z.number().positive(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const result = await db.insert(disbursements).values({
          aidRequestId: input.aidRequestId,
          memberId: input.memberId,
          amount: input.amount.toString(),
          status: "pending",
        });

        await logAudit(ctx.user.id, "CREATE", "DISBURSEMENT", undefined, null, input);
        return { success: true };
      }),

    sign: protectedProcedure
      .input(z.object({
        disbursementId: z.number(),
        signatureHash: z.string(),
      }))
      .mutation(async ({ input, ctx }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const disbursement = await db.select().from(disbursements).where(eq(disbursements.id, input.disbursementId)).limit(1);
        if (!disbursement.length) throw new Error("Disbursement not found");

        const disb = disbursement[0];
        let newStatus = disb.status;

        if (!disb.signature1UserId) {
          // Première signature
          await db.update(disbursements)
            .set({
              signature1UserId: ctx.user.id,
              signature1Date: new Date(),
              signature1Hash: input.signatureHash,
              status: "signed_1",
            })
            .where(eq(disbursements.id, input.disbursementId));
          newStatus = "signed_1";
        } else if (!disb.signature2UserId) {
          // Deuxième signature
          await db.update(disbursements)
            .set({
              signature2UserId: ctx.user.id,
              signature2Date: new Date(),
              signature2Hash: input.signatureHash,
              status: "signed_2",
              disbursementDate: new Date(),
            })
            .where(eq(disbursements.id, input.disbursementId));
          newStatus = "signed_2";
        } else {
          throw new Error("Disbursement already fully signed");
        }

        await logAudit(ctx.user.id, "SIGN", "DISBURSEMENT", input.disbursementId, null, { status: newStatus });
        return { success: true, status: newStatus };
      }),
  }),

  // ============ ALERTS ============
  alerts: router({
    getUnresolved: protectedProcedure.query(async () => {
      return getUnresolvedAlerts();
    }),
  }),

  // ============ AID TYPES ============
  aidTypes: router({
    getAll: protectedProcedure.query(async () => {
      return getAidTypes();
    }),
  }),
});

export type AppRouter = typeof appRouter;
