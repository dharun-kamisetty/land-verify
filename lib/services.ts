import {
    ENCUMBRANCE_C,
    LITIGATION_B,
    RECORD_A,
    RECORD_B,
    RECORD_C,
    RECORD_PROHIBITED
} from "./mockData";
import { VerificationResult, TrustScoreFactor } from "./types";

const MOCK_DELAY_MS = 2500;

export class LandService {

    static async verifyLand(inputSurveyNo: string): Promise<VerificationResult> {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

        const normalizedInput = inputSurveyNo.trim().toUpperCase();

        // Default: Not Found
        if (!normalizedInput) {
            throw new Error("Please enter a survey number");
        }

        let result: Partial<VerificationResult> = {
            surveyNumber: normalizedInput,
            timestamp: new Date().toISOString(),
            factors: [],
        };

        // Scenario Logic
        if (normalizedInput.includes("999") || normalizedInput.includes("SAFE")) {
            return this.buildResult(result, RECORD_A, 100, []);
        }

        if (normalizedInput.includes("666") || normalizedInput.includes("DISPUTE")) {
            const factors: TrustScoreFactor[] = [
                {
                    source: "Litigation",
                    deduction: 50,
                    reason: "Active Court Case Found",
                    severity: "High",
                    details: `Case ${LITIGATION_B.caseId}: ${LITIGATION_B.description}`
                },
                {
                    source: "Registry",
                    deduction: 5,
                    reason: "Ownership Title Unclear",
                    severity: "Low"
                }
            ];
            const res = this.buildResult(result, RECORD_B, 45, factors);
            res.litigation = LITIGATION_B;
            return res;
        }

        if (normalizedInput.includes("777") || normalizedInput.includes("LOAN")) {
            const factors: TrustScoreFactor[] = [
                {
                    source: "Encumbrance",
                    deduction: 20,
                    reason: "Active Mortgage Found",
                    severity: "Medium",
                    details: `${ENCUMBRANCE_C.bankName} - ₹${ENCUMBRANCE_C.loanAmount.toLocaleString()}`
                }
            ];
            const res = this.buildResult(result, RECORD_C, 80, factors);
            res.encumbrance = ENCUMBRANCE_C;
            return res;
        }

        if (normalizedInput.includes("000") || normalizedInput.includes("GOVT")) {
            const factors: TrustScoreFactor[] = [
                {
                    source: "Registry",
                    deduction: 100,
                    reason: "Prohibited Govt Land",
                    severity: "High",
                }
            ];
            return this.buildResult(result, RECORD_PROHIBITED, 0, factors);
        }

        // Default Not Found
        throw new Error(`Record for Survey No. ${normalizedInput} not found in database.`);
    }

    private static buildResult(
        base: Partial<VerificationResult>,
        record: any,
        score: number,
        factors: TrustScoreFactor[]
    ): VerificationResult {
        let status: "Verified" | "Warning" | "Danger" = "Verified";
        if (score < 50) status = "Danger";
        else if (score < 90) status = "Warning";

        return {
            ...base,
            trustScore: score,
            overallStatus: status,
            landRecord: record,
            factors: factors,
            blockchainHash: "0x7f" + Math.random().toString(16).slice(2, 10) + "...3a"
        } as VerificationResult;
    }
}
