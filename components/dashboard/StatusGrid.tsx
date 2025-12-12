import {
    ShieldCheck,
    AlertTriangle,
    Gavel,
    Landmark,
    FileCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VerificationResult } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StatusGridProps {
    data: VerificationResult;
}

export function StatusGrid({ data }: StatusGridProps) {
    const isClean = data.trustScore === 100;

    // Helpers
    const getLitigationStatus = () => {
        if (data.litigation) return { color: "text-rose-600", bg: "bg-rose-50", icon: Gavel, text: "Litigation Found", desc: "Active Court Case" };
        return { color: "text-emerald-600", bg: "bg-emerald-50", icon: ShieldCheck, text: "Clean Record", desc: "No Court Cases" };
    };

    const getFinancialStatus = () => {
        if (data.encumbrance) return { color: "text-amber-600", bg: "bg-amber-50", icon: Landmark, text: "Encumbered", desc: "Active Mortgage" };
        return { color: "text-emerald-600", bg: "bg-emerald-50", icon: FileCheck, text: "Clear Title", desc: "No Active Loans" };
    };

    const getRegistryStatus = () => {
        if (data.landRecord?.status === "Prohibited") return { color: "text-rose-600", bg: "bg-rose-50", icon: AlertTriangle, text: "Prohibited", desc: "Govt/Water Body" };
        if (data.landRecord?.status === "Disputed") return { color: "text-rose-600", bg: "bg-rose-50", icon: AlertTriangle, text: "Disputed", desc: "Ownership Unclear" };
        return { color: "text-emerald-600", bg: "bg-emerald-50", icon: ShieldCheck, text: "Verified", desc: "Registry Match" };
    };

    const cards = [
        { title: "Registry Status", ...getRegistryStatus() },
        { title: "Litigation Check", ...getLitigationStatus() },
        { title: "Financial Check", ...getFinancialStatus() },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {cards.map((card, idx) => (
                <Card key={idx} className="border-slate-100 shadow-sm relative overflow-hidden">

                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">
                            {card.title}
                        </CardTitle>
                        <div className={cn("p-2 rounded-full", card.bg)}>
                            <card.icon className={cn("h-4 w-4", card.color)} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className={cn("text-xl font-bold", card.color)}>{card.text}</div>
                        <p className="text-xs text-slate-500 mt-1">
                            {card.desc}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
