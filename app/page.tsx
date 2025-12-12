"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LandService } from "@/lib/services";
import { VerificationResult } from "@/lib/types";

// Components
import { VerificationLoader } from "@/components/shared/Loader";
import { TrustScore } from "@/components/dashboard/TrustScore";
import { StatusGrid } from "@/components/dashboard/StatusGrid";
import { DetailsTable } from "@/components/dashboard/DetailsTable";

export default function Home() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "result">("idle");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus("loading");
    setError(null);
    setResult(null);

    try {
      const data = await LandService.verifyLand(query);
      setResult(data);
      setStatus("result");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setStatus("idle");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">

      {/* Header / Nav */}
      <header className="fixed top-0 w-full z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">L</div>
            <span className="text-xl font-bold tracking-tight">LandVerify</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => { setStatus('idle'); setQuery(''); }}>New Search</Button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 pt-24 pb-12 max-w-5xl">

        {/* HERO SECTION - Show only when Idle or Loading */}
        <AnimatePresence mode="wait">
          {(status === "idle" || status === "loading") && (
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                Verify Land Records <br />
                <span className="text-emerald-600">In Seconds</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mb-10">
                AI-powered land verification engine. Check Registry ownership, Litigation history, and Financial encumbrances instantly.
              </p>

              {/* Search Box */}
              {status === "idle" && (
                <motion.div
                  className="w-full max-w-md"
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                >
                  <form onSubmit={handleSearch} className="flex flex-col gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                      <Input
                        placeholder="Enter Survey No (e.g., 999/SAFE)"
                        className="pl-10 h-12 text-lg shadow-sm"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full bg-emerald-600 hover:bg-emerald-700 font-semibold text-lg h-12">
                      Verify Now
                    </Button>
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                  </form>

                  {/* Quick Tips */}
                  <div className="mt-8 text-sm text-slate-500">
                    <p className="mb-2 font-medium">Try Demo Numbers:</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded cursor-pointer" onClick={() => setQuery("999/SAFE")}>999/SAFE</span>
                      <span className="bg-rose-100 text-rose-800 px-2 py-1 rounded cursor-pointer" onClick={() => setQuery("666/DISPUTE")}>666/DISPUTE</span>
                      <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded cursor-pointer" onClick={() => setQuery("777/LOAN")}>777/LOAN</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === "loading" && (
                <VerificationLoader />
              )}

            </motion.div>
          )}

          {/* RESULTS DASHBOARD */}
          {status === "result" && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Col: Trust Score */}
                <div className="lg:col-span-1">
                  <Card className="h-full border-t-4 border-t-emerald-500 shadow-md">
                    <CardContent className="pt-6 flex flex-col items-center justify-center h-full min-h-[300px]">
                      <TrustScore score={result.trustScore} />
                      <div className="text-center mt-4 px-4">
                        <h3 className="text-xl font-bold text-slate-800">
                          {result.overallStatus === "Verified" ? "Safe to Buy" : result.overallStatus === "Warning" ? "Action Required" : "High Risk"}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2">
                          {result.overallStatus === "Verified"
                            ? "No critical issues found across 3 databases."
                            : "Review the flagged items carefully before proceeding."}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Col: Details */}
                <div className="lg:col-span-2 space-y-6">
                  <StatusGrid data={result} />
                  <DetailsTable data={result} />
                </div>

              </div>

              {/* Footer / Blockchain Badge */}
              <div className="mt-8 flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-slate-200 text-xs rounded-full font-mono">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Verified on Blockchain: {result.blockchainHash}
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
