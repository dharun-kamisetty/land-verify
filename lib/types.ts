export type VerificationStatus = "Clean" | "Disputed" | "Encumbered" | "Prohibited";
export type VerificationSource = "Registry" | "Litigation" | "Encumbrance";

export interface LandRecord {
    surveyNumber: string;
    owner: string;
    district: string;
    bounds: string; // e.g., "North: Road, South: Lake"
    status: VerificationStatus;
}

export interface LitigationRecord {
    caseId: string;
    court: string;
    petitioner: string;
    respondent: string;
    status: "Active" | "Closed" | "Stayed";
    description: string;
}

export interface EncumbranceRecord {
    bankName: string;
    loanAmount: number;
    date: string;
    type: "Mortgage" | "Lien";
}

export interface TrustScoreFactor {
    source: VerificationSource;
    deduction: number;
    reason: string;
    severity: "High" | "Medium" | "Low" | "Safe";
    details?: string;
}

export interface VerificationResult {
    surveyNumber: string;
    trustScore: number;
    overallStatus: "Verified" | "Warning" | "Danger";
    landRecord: LandRecord | null;
    litigation?: LitigationRecord;
    encumbrance?: EncumbranceRecord;
    factors: TrustScoreFactor[];
    timestamp: string;
    blockchainHash?: string; // Simulated
}
