/**
 * Referral contract. This remains a placeholder until generation and
 * redemption are backed by module services.
 */
export interface ReferralCode {
  code: string;
  expiresAt?: string;
  redemptions: number;
}

export function makePlaceholderReferral(): ReferralCode {
  return { code: "ECO-SOON", redemptions: 0 };
}
