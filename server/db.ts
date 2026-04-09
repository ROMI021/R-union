import { eq, and, desc, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, members, contributions, aidRequests, disbursements, fines, alerts, aidTypes, guarantees, auditLogs } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ MEMBERS ============

export async function getMembersByStatus(status: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(members).where(eq(members.status, status as any));
}

export async function getMemberById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(members).where(eq(members.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllMembers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(members).orderBy(desc(members.createdAt));
}

// ============ CONTRIBUTIONS ============

export async function getContributionsByMember(memberId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contributions).where(eq(contributions.memberId, memberId)).orderBy(desc(contributions.createdAt));
}

export async function getLateContributions() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(contributions).where(eq(contributions.status, "late" as any));
}

// ============ AID REQUESTS ============

export async function getAidRequestsByMember(memberId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(aidRequests).where(eq(aidRequests.memberId, memberId)).orderBy(desc(aidRequests.createdAt));
}

export async function getAidRequestsByStatus(status: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(aidRequests).where(eq(aidRequests.status, status as any)).orderBy(desc(aidRequests.createdAt));
}

// ============ DISBURSEMENTS ============

export async function getDisbursementsByStatus(status: string) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(disbursements).where(eq(disbursements.status, status as any)).orderBy(desc(disbursements.createdAt));
}

export async function getDisbursementById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(disbursements).where(eq(disbursements.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ============ ALERTS ============

export async function getUnresolvedAlerts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(alerts).where(eq(alerts.isResolved, false)).orderBy(desc(alerts.createdAt));
}

export async function getAlertsByMember(memberId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(alerts).where(eq(alerts.memberId, memberId)).orderBy(desc(alerts.createdAt));
}

// ============ AID TYPES ============

export async function getAidTypes() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(aidTypes).where(eq(aidTypes.isActive, true));
}

// ============ FINES ============

export async function getFinesByMember(memberId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(fines).where(eq(fines.memberId, memberId)).orderBy(desc(fines.createdAt));
}

// ============ AUDIT LOGS ============

export async function logAudit(userId: number, action: string, entityType: string, entityId?: number, oldValues?: any, newValues?: any) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(auditLogs).values({
    userId,
    action,
    entityType,
    entityId,
    oldValues,
    newValues,
  });
}
