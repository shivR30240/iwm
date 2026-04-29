"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Phone, LogIn, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

const DEMO_ACCOUNTS = [
  { email: "admin@imc.gov.in", password: "admin123", role: "Admin" },
  { email: "rajesh.sharma@imc.gov.in", password: "dept123", role: "Dept Head (Water)" },
  { email: "priya.verma@imc.gov.in", password: "officer123", role: "Officer (Water)" },
  { email: "ramesh.yadav@imc.gov.in", password: "field123", role: "Field Staff (Water)" },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);
    if (!result.success) {
      setError(result.error || "Login failed");
    }
    setLoading(false);
  };

  const fillDemo = (acc: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError("");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary-light)] to-[#1a8fa0] p-12 text-white">
        <Link href="/" className="flex items-center gap-2 mb-12">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
            <Phone className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold">Voice-Connect</span>
        </Link>
        <h1 className="font-[family-name:var(--font-hind)] text-4xl font-bold leading-tight">Indore&apos;s Voice-First<br />Civic Platform</h1>
        <p className="mt-4 text-lg text-white/80 max-w-md">
          Manage civic complaints, track resolutions, and serve citizens better through our integrated dashboard system.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm">
          <div className="rounded-lg bg-white/10 p-4">
            <p className="text-2xl font-bold">60+</p>
            <p className="text-sm text-white/70">Active Tickets</p>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <p className="text-2xl font-bold">6</p>
            <p className="text-sm text-white/70">Departments</p>
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)]">
              <Phone className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[var(--color-primary)]">Voice-Connect</span>
          </div>

          <h2 className="font-[family-name:var(--font-hind)] text-2xl font-bold text-[var(--color-foreground)]">Staff Login</h2>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">Sign in to access your dashboard</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <Input label="Email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your.name@imc.gov.in" />
            <div className="relative">
              <Input label="Password" type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> : <LogIn className="h-4 w-4" />}
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-8 border-t border-[var(--color-border)] pt-6">
            <p className="mb-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wider">Demo Accounts</p>
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map(acc => (
                <button key={acc.email} onClick={() => fillDemo(acc)}
                  className="flex w-full items-center justify-between rounded-lg border border-[var(--color-border)] px-3 py-2 text-left text-sm hover:bg-[var(--color-muted)] transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium text-[var(--color-foreground)]">{acc.role}</p>
                    <p className="text-xs text-[var(--color-muted-foreground)]">{acc.email}</p>
                  </div>
                  <span className="text-xs text-[var(--color-primary)]">Use</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[var(--color-muted-foreground)]">
            <Link href="/" className="text-[var(--color-primary)] hover:underline">Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
