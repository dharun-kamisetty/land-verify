import { EncumbranceRecord, LandRecord, LitigationRecord } from "./types";

// Scenario A: Clean
export const RECORD_A: LandRecord = {
    surveyNumber: "999/SAFE",
    owner: "Ramesh Gupta",
    district: "Hyderabad South",
    bounds: "North: Road, South: Park, East: Plot 998, West: Plot 1000",
    status: "Clean",
};

// Scenario B: Disputed
export const RECORD_B: LandRecord = {
    surveyNumber: "666/DISPUTE",
    owner: "Suresh Reddy (Disputed)",
    district: "Ranga Reddy",
    bounds: "North: Highway, South: Lake Buffer Zone",
    status: "Disputed",
};

export const LITIGATION_B: LitigationRecord = {
    caseId: "OS/2024/55",
    court: "Civil Court, Ranga Reddy",
    petitioner: "State Government",
    respondent: "Suresh Reddy",
    status: "Active",
    description: "Injunction Order Active - Land falls under prohibited water body buffer zone.",
};

// Scenario C: Mortgaged
export const RECORD_C: LandRecord = {
    surveyNumber: "777/LOAN",
    owner: "Anita Desai",
    district: "Cyberabad",
    bounds: "North: Apartment Complex, South: Road",
    status: "Encumbered",
};

export const ENCUMBRANCE_C: EncumbranceRecord = {
    bankName: "HDFC Bank",
    loanAmount: 4500000,
    date: "2023-11-15",
    type: "Mortgage",
};

// Fallback / Prohibited
export const RECORD_PROHIBITED: LandRecord = {
    surveyNumber: "000/GOVT",
    owner: "GOVT OF TELANGANA",
    district: "Hyderabad Central",
    bounds: "Govt Reserved Land",
    status: "Prohibited",
};
