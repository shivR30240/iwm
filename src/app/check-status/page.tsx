"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, getStatusVariant, getPriorityVariant } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Search, CheckCircle, Circle, Clock, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface TicketResult {
  id: string;
  category: string;
  status: string;
  priority: string;
  wardName: string;
  departmentId: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  statusHistory: { toStatus: string; changedAt: string; note: string }[];
}

const STATUS_ORDER = ["open", "assigned", "in_progress", "resolved", "closed"];
const STATUS_LABELS: Record<string, string> = {
  open: "Received",
  assigned: "Assigned",
  in_progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
  escalated: "Escalated",
};

export default function CheckStatusPage() {
  const [ticketId, setTicketId] = useState("");
  const [captchaA] = useState(Math.floor(Math.random() * 9) + 1);
  const [captchaB] = useState(Math.floor(Math.random() * 9) + 1);
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [result, setResult] = useState<TicketResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!ticketId.trim()) { setError("Please enter a Ticket ID"); return; }
    if (parseInt(captchaAnswer) !== captchaA + captchaB) { setError("Incorrect answer. Please solve the math problem."); return; }

    setLoading(true);
    try {
      const res = await fetch(`/api/tickets/status/${ticketId.trim().toUpperCase()}`);
      const data = await res.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setError(data.error?.message || "Ticket not found. Please check the ID and try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIndex = (status: string) => STATUS_ORDER.indexOf(status);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="font-[family-name:var(--font-hind)] text-3xl font-bold text-[var(--color-foreground)]">Check Your Ticket Status</h1>
          <p className="mt-2 text-[var(--color-muted-foreground)]">Enter your Ticket ID to track your complaint</p>
          <p className="text-sm text-[var(--color-muted-foreground)]">अपनी शिकायत ट्रैक करने के लिए अपना टिकट आईडी दर्ज करें</p>
        </div>

        {/* Search Form */}
        <Card className="mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <Input
              label="Ticket ID"
              placeholder="e.g., IVC-2024-00001"
              value={ticketId}
              onChange={e => setTicketId(e.target.value)}
              className="text-lg"
            />
            <div className="flex items-end gap-4">
              <Input
                label={`Verify: What is ${captchaA} + ${captchaB}?`}
                placeholder="Your answer"
                type="number"
                value={captchaAnswer}
                onChange={e => setCaptchaAnswer(e.target.value)}
                className="max-w-[200px]"
              />
              <Button type="submit" disabled={loading} className="h-10">
                {loading ? (
                  <span className="flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Searching...</span>
                ) : (
                  <><Search className="h-4 w-4" /> Search</>
                )}
              </Button>
            </div>
            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
          </form>
        </Card>

        {/* Result */}
        {result && (
          <Card>
            <div className="space-y-6">
              {/* Ticket Info */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[var(--color-foreground)]">{result.id}</h2>
                  <p className="text-sm text-[var(--color-muted-foreground)] capitalize">{result.category.replace(/_/g, " ")}</p>
                </div>
                <div className="flex gap-2">
                  <Badge variant={getStatusVariant(result.status)}>{STATUS_LABELS[result.status] || result.status}</Badge>
                  <Badge variant={getPriorityVariant(result.priority)}>{result.priority}</Badge>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-sm">
                <div><span className="text-[var(--color-muted-foreground)]">Ward:</span> <span className="font-medium">{result.wardName}</span></div>
                <div><span className="text-[var(--color-muted-foreground)]">Department:</span> <span className="font-medium">{result.departmentId}</span></div>
                <div><span className="text-[var(--color-muted-foreground)]">Filed On:</span> <span className="font-medium">{new Date(result.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                <div><span className="text-[var(--color-muted-foreground)]">Last Updated:</span> <span className="font-medium">{new Date(result.updatedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
              </div>

              {/* Status Timeline */}
              <div>
                <h3 className="mb-4 font-semibold text-[var(--color-foreground)]">Progress Timeline</h3>
                <div className="space-y-0">
                  {STATUS_ORDER.map((status, i) => {
                    const currentIndex = getStatusIndex(result.status === "escalated" ? "in_progress" : result.status);
                    const isCompleted = i <= currentIndex && i < STATUS_ORDER.length;
                    const isCurrent = i === currentIndex;
                    const historyEntry = result.statusHistory.find(h => h.toStatus === status);

                    return (
                      <div key={status} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          {isCompleted ? (
                            <CheckCircle className={`h-6 w-6 ${isCurrent ? "text-[var(--color-primary)]" : "text-green-500"}`} />
                          ) : (
                            <Circle className="h-6 w-6 text-gray-300" />
                          )}
                          {i < STATUS_ORDER.length - 1 && (
                            <div className={`w-0.5 h-8 ${isCompleted && i < currentIndex ? "bg-green-500" : "bg-gray-200"}`} />
                          )}
                        </div>
                        <div className="pb-4">
                          <p className={`text-sm font-medium ${isCompleted ? "text-[var(--color-foreground)]" : "text-gray-400"}`}>
                            {STATUS_LABELS[status]}
                            {isCurrent && result.status === "escalated" && <Badge variant="danger" className="ml-2">Escalated</Badge>}
                          </p>
                          {historyEntry && (
                            <p className="text-xs text-[var(--color-muted-foreground)]">
                              {new Date(historyEntry.changedAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                              {historyEntry.note && ` - ${historyEntry.note}`}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Help text */}
        <div className="mt-8 text-center text-sm text-[var(--color-muted-foreground)]">
          <p>Don&apos;t have a Ticket ID? Call <strong>1800-XXX-XXXX</strong> to file a complaint.</p>
          <p className="mt-1">टिकट आईडी नहीं है? शिकायत दर्ज करने के लिए <strong>1800-XXX-XXXX</strong> पर कॉल करें।</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
