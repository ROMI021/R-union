import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, json } from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "president", "treasurer", "secretary", "commissioner", "member"]).default("member").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Membres de la tontine
 */
export const members = mysqlTable("members", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  firstName: varchar("firstName", { length: 100 }).notNull(),
  lastName: varchar("lastName", { length: 100 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 20 }),
  idCardNumber: varchar("idCardNumber", { length: 50 }).notNull().unique(),
  idCardUrl: text("idCardUrl"),
  photoUrl: text("photoUrl"),
  sponsor: varchar("sponsor", { length: 100 }),
  status: mysqlEnum("status", ["active", "suspended", "removed"]).default("active").notNull(),
  joinDate: timestamp("joinDate").defaultNow().notNull(),
  nkapScore: int("nkapScore").default(sql`0`).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Member = typeof members.$inferSelect;
export type InsertMember = typeof members.$inferInsert;

/**
 * Types d'aides (Deuil, Naissance, Mariage)
 */
export const aidTypes = mysqlTable("aidTypes", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  description: text("description"),
  standardAmount: decimal("standardAmount", { precision: 10, scale: 2 }).notNull(),
  isActive: boolean("isActive").default(sql`true`).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AidType = typeof aidTypes.$inferSelect;
export type InsertAidType = typeof aidTypes.$inferInsert;

/**
 * Cotisations (Secours et Épargne)
 */
export const contributions = mysqlTable("contributions", {
  id: int("id").autoincrement().primaryKey(),
  memberId: int("memberId").notNull(),
  cashType: mysqlEnum("cashType", ["secours", "epargne"]).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  dueDate: timestamp("dueDate").notNull(),
  paidDate: timestamp("paidDate"),
  status: mysqlEnum("status", ["pending", "paid", "late", "cancelled"]).default("pending").notNull(),
  daysLate: int("daysLate").default(sql`0`).notNull(),
  fineApplied: decimal("fineApplied", { precision: 10, scale: 2 }).default(sql`0`).notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Contribution = typeof contributions.$inferSelect;
export type InsertContribution = typeof contributions.$inferInsert;

/**
 * Demandes d'aide
 */
export const aidRequests = mysqlTable("aidRequests", {
  id: int("id").autoincrement().primaryKey(),
  memberId: int("memberId").notNull(),
  aidTypeId: int("aidTypeId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  reason: text("reason").notNull(),
  proofUrl: text("proofUrl"),
  status: mysqlEnum("status", ["submitted", "verification", "approved", "rejected", "disbursed"]).default("submitted").notNull(),
  verificationNotes: text("verificationNotes"),
  approvalDate: timestamp("approvalDate"),
  approvedBy: int("approvedBy"),
  submittedDate: timestamp("submittedDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AidRequest = typeof aidRequests.$inferSelect;
export type InsertAidRequest = typeof aidRequests.$inferInsert;

/**
 * Décaissements avec double signature
 */
export const disbursements = mysqlTable("disbursements", {
  id: int("id").autoincrement().primaryKey(),
  aidRequestId: int("aidRequestId").notNull(),
  memberId: int("memberId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["pending", "signed_1", "signed_2", "completed", "cancelled"]).default("pending").notNull(),
  signature1UserId: int("signature1UserId"),
  signature1Date: timestamp("signature1Date"),
  signature1Hash: varchar("signature1Hash", { length: 255 }),
  signature2UserId: int("signature2UserId"),
  signature2Date: timestamp("signature2Date"),
  signature2Hash: varchar("signature2Hash", { length: 255 }),
  disbursementDate: timestamp("disbursementDate"),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Disbursement = typeof disbursements.$inferSelect;
export type InsertDisbursement = typeof disbursements.$inferInsert;

/**
 * Amendes pour retard de cotisation
 */
export const fines = mysqlTable("fines", {
  id: int("id").autoincrement().primaryKey(),
  memberId: int("memberId").notNull(),
  contributionId: int("contributionId"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  reason: varchar("reason", { length: 255 }).notNull(),
  status: mysqlEnum("status", ["pending", "paid", "waived"]).default("pending").notNull(),
  paidDate: timestamp("paidDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Fine = typeof fines.$inferSelect;
export type InsertFine = typeof fines.$inferInsert;

/**
 * Cautions (garanties des membres)
 */
export const guarantees = mysqlTable("guarantees", {
  id: int("id").autoincrement().primaryKey(),
  memberId: int("memberId").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["active", "released", "forfeited"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Guarantee = typeof guarantees.$inferSelect;
export type InsertGuarantee = typeof guarantees.$inferInsert;

/**
 * Logs d'audit pour la traçabilité
 */
export const auditLogs = mysqlTable("auditLogs", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 50 }).notNull(),
  entityId: int("entityId"),
  oldValues: json("oldValues"),
  newValues: json("newValues"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = typeof auditLogs.$inferInsert;

/**
 * Alertes de doublons et anomalies
 */
export const alerts = mysqlTable("alerts", {
  id: int("id").autoincrement().primaryKey(),
  type: mysqlEnum("type", ["duplicate_aid", "late_contribution", "suspicious_activity"]).notNull(),
  memberId: int("memberId"),
  relatedMemberIds: json("relatedMemberIds"),
  message: text("message").notNull(),
  severity: mysqlEnum("severity", ["low", "medium", "high"]).default("medium").notNull(),
  isResolved: boolean("isResolved").default(sql`false`).notNull(),
  resolvedBy: int("resolvedBy"),
  resolvedDate: timestamp("resolvedDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = typeof alerts.$inferInsert;
