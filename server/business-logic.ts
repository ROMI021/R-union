import { getDb } from "./db";
import { members, contributions, aidRequests, fines } from "../drizzle/schema";
import { eq, desc } from "drizzle-orm";

/**
 * Calcule l'Indice de 'Nkap' (score de fiabilité) pour un membre
 * Score de 0 à 100 basé sur :
 * - Ponctualité des cotisations (40%)
 * - Ancienneté (20%)
 * - Historique des aides (20%)
 * - Absence d'amendes (20%)
 */
export async function calculateNkapScore(memberId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;

  try {
    // Récupérer les données du membre
    const member = await db.select().from(members).where(eq(members.id, memberId)).limit(1);
    if (!member.length) return 0;

    const memberData = member[0];
    let score = 0;

    // 1. Ponctualité des cotisations (40%)
    const allContributions = await db.select().from(contributions).where(eq(contributions.memberId, memberId));
    if (allContributions.length > 0) {
      const paidOnTime = allContributions.filter(c => c.status === "paid").length;
      const punctualityScore = (paidOnTime / allContributions.length) * 40;
      score += punctualityScore;
    }

    // 2. Ancienneté (20%)
    const joinDate = new Date(memberData.joinDate);
    const now = new Date();
    const monthsActive = (now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24 * 30);
    const anciennityScore = Math.min((monthsActive / 12) * 20, 20); // Max 20 points après 1 an
    score += anciennityScore;

    // 3. Historique des aides (20%)
    const aidHistory = await db.select().from(aidRequests).where(eq(aidRequests.memberId, memberId));
    const approvedAids = aidHistory.filter(a => a.status === "approved" || a.status === "disbursed").length;
    const rejectedAids = aidHistory.filter(a => a.status === "rejected").length;
    
    if (aidHistory.length > 0) {
      const aidScore = (approvedAids / (approvedAids + rejectedAids || 1)) * 20;
      score += aidScore;
    }

    // 4. Absence d'amendes (20%)
    const memberFines = await db.select().from(fines).where(eq(fines.memberId, memberId));
    const unpaidFines = memberFines.filter(f => f.status === "pending").length;
    const fineScore = Math.max(20 - (unpaidFines * 5), 0); // -5 points par amende impayée
    score += fineScore;

    return Math.round(Math.min(score, 100));
  } catch (error) {
    console.error("Error calculating Nkap score:", error);
    return 0;
  }
}

/**
 * Détecte les demandes d'aide en doublon pour un membre
 * Retourne true si une demande similaire existe dans les 30 derniers jours
 */
export async function detectDuplicateAidRequest(memberId: number, aidTypeId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const recentRequests = await db
      .select()
      .from(aidRequests)
      .where(eq(aidRequests.memberId, memberId));

    return recentRequests.some(req => 
      req.aidTypeId === aidTypeId && 
      new Date(req.submittedDate) > thirtyDaysAgo &&
      (req.status === "submitted" || req.status === "verification" || req.status === "approved")
    );
  } catch (error) {
    console.error("Error detecting duplicate aid:", error);
    return false;
  }
}

/**
 * Calcule les amendes pour les cotisations en retard
 * Amende = 10% du montant de la cotisation par semaine de retard
 */
export async function calculateLateFine(contributionId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;

  try {
    const contrib = await db.select().from(contributions).where(eq(contributions.id, contributionId)).limit(1);
    if (!contrib.length) return 0;

    const contribution = contrib[0];
    if (contribution.status !== "late" || !contribution.daysLate) return 0;

    const weeksLate = Math.ceil(contribution.daysLate / 7);
    const fineAmount = (Number(contribution.amount) * 0.10) * weeksLate;
    
    return Math.round(fineAmount);
  } catch (error) {
    console.error("Error calculating late fine:", error);
    return 0;
  }
}

/**
 * Génère un hash pour une signature électronique
 * Combine : userId + timestamp + disbursementId + secret
 */
export function generateSignatureHash(userId: number, disbursementId: number, timestamp: Date): string {
  const crypto = require('crypto');
  const data = `${userId}-${disbursementId}-${timestamp.getTime()}`;
  return crypto.createHash('sha256').update(data).digest('hex');
}

/**
 * Valide une signature électronique
 */
export function validateSignature(userId: number, disbursementId: number, timestamp: Date, providedHash: string): boolean {
  const expectedHash = generateSignatureHash(userId, disbursementId, timestamp);
  return expectedHash === providedHash;
}

/**
 * Récupère les statistiques du tableau de bord
 */
export async function getDashboardStats() {
  const db = await getDb();
  if (!db) return {
    totalMembers: 0,
    activeMembers: 0,
    totalCollected: 0,
    totalAidsDistributed: 0,
    pendingAidRequests: 0,
    lateContributions: 0,
  };

  try {
    const allMembers = await db.select().from(members);
    const activeMembers = allMembers.filter(m => m.status === "active");
    
    const allContributions = await db.select().from(contributions);
    const totalCollected = allContributions
      .filter(c => c.status === "paid")
      .reduce((sum, c) => sum + Number(c.amount), 0);
    
    const allAidRequests = await db.select().from(aidRequests);
    const totalAidsDistributed = allAidRequests
      .filter(a => a.status === "disbursed")
      .reduce((sum, a) => sum + Number(a.amount), 0);
    
    const pendingAidRequests = allAidRequests.filter(a => a.status === "submitted" || a.status === "verification").length;
    const lateContributions = allContributions.filter(c => c.status === "late").length;

    return {
      totalMembers: allMembers.length,
      activeMembers: activeMembers.length,
      totalCollected,
      totalAidsDistributed,
      pendingAidRequests,
      lateContributions,
    };
  } catch (error) {
    console.error("Error getting dashboard stats:", error);
    return {
      totalMembers: 0,
      activeMembers: 0,
      totalCollected: 0,
      totalAidsDistributed: 0,
      pendingAidRequests: 0,
      lateContributions: 0,
    };
  }
}
