import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VerificationResult } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

interface DetailsTableProps {
    data: VerificationResult;
}

export function DetailsTable({ data }: DetailsTableProps) {
    const { landRecord, litigation, encumbrance } = data;

    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle>Parcel Details</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">

                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex flex-col space-y-1">
                            <span className="text-slate-500">Owner Name</span>
                            <span className="font-medium">{landRecord?.owner}</span>
                        </div>
                        <div className="flex flex-col space-y-1">
                            <span className="text-slate-500">District / Region</span>
                            <span className="font-medium">{landRecord?.district}</span>
                        </div>
                        <div className="flex flex-col space-y-1">
                            <span className="text-slate-500">Boundaries</span>
                            <span className="font-medium text-slate-700">{landRecord?.bounds}</span>
                        </div>
                        <div className="flex flex-col space-y-1">
                            <span className="text-slate-500">Verified On</span>
                            <span className="font-medium">{new Date(data.timestamp).toLocaleDateString()}</span>
                        </div>
                    </div>

                    {/* Conditional Litigation Info */}
                    {litigation && (
                        <div className="rounded-md bg-rose-50 p-4 border border-rose-100">
                            <h4 className="text-rose-800 font-semibold mb-2 flex items-center">
                                Litigation Details
                                <Badge variant="destructive" className="ml-2">Active Case</Badge>
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-rose-900">
                                <div><span className="opacity-70">Case ID:</span> {litigation.caseId}</div>
                                <div><span className="opacity-70">Court:</span> {litigation.court}</div>
                                <div className="col-span-1 md:col-span-2"><span className="opacity-70">Issue:</span> {litigation.description}</div>
                            </div>
                        </div>
                    )}

                    {/* Conditional Encumbrance Info */}
                    {encumbrance && (
                        <div className="rounded-md bg-amber-50 p-4 border border-amber-100">
                            <h4 className="text-amber-800 font-semibold mb-2 flex items-center">
                                Encumbrance Details
                                <Badge variant="warning" className="ml-2">Mortgaged</Badge>
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-amber-900">
                                <div><span className="opacity-70">Bank:</span> {encumbrance.bankName}</div>
                                <div><span className="opacity-70">Amount:</span> ₹{encumbrance.loanAmount.toLocaleString()}</div>
                            </div>
                        </div>
                    )}

                </div>
            </CardContent>
        </Card>
    );
}
