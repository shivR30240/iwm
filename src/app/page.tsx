import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Phone, Mic, Ticket, Search, ArrowRight, CheckCircle, Users, Clock, Building2, MessageCircle, Star, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[var(--color-background)]">
          {/* Background grid pattern */}
          <div className="absolute inset-0 grid-pattern opacity-50" />
          
          {/* Gradient orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[var(--color-secondary)]/10 rounded-full blur-3xl" />
          
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="max-w-2xl">
                {/* Status badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] mb-8 animate-fade-in">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]"></span>
                  </span>
                  <span className="text-sm font-medium text-[var(--color-muted-foreground)]">Available 24/7</span>
                </div>
                
                <h1 className="font-[family-name:var(--font-hind)] text-5xl font-bold leading-tight text-[var(--color-foreground)] sm:text-6xl lg:text-7xl animate-fade-in-up">
                  Your Voice,
                  <br />
                  <span className="text-gradient">Your City</span>
                </h1>
                
                <p className="mt-4 font-[family-name:var(--font-hind)] text-2xl text-[var(--color-muted-foreground)] sm:text-3xl">
                  आपकी आवाज़, आपका शहर
                </p>
                
                <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted-foreground)] max-w-lg">
                  Report civic issues in Indore with just a phone call or WhatsApp message. No app needed, no forms to fill.
                </p>
                
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href="tel:1800XXXXXXX">
                    <Button size="lg" className="text-base">
                      <Phone className="h-5 w-5" />
                      Call Now
                    </Button>
                  </a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" variant="secondary" className="text-base">
                      <MessageCircle className="h-5 w-5" />
                      WhatsApp
                    </Button>
                  </a>
                  <Link href="/check-status">
                    <Button size="lg" variant="outline" className="text-base">
                      Check Status
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Hero Visual - Bento Grid */}
              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 hover-lift">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-dark)]">
                        <Phone className="h-7 w-7 text-[var(--color-primary)]" />
                      </div>
                      <div>
                        <p className="text-sm text-[var(--color-muted-foreground)]">Toll-Free Helpline</p>
                        <p className="text-2xl font-bold text-[var(--color-foreground)]">1800-XXX-XXXX</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 hover-lift">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 mb-4">
                      <MessageCircle className="h-6 w-6 text-green-500" />
                    </div>
                    <p className="text-sm text-[var(--color-muted-foreground)]">WhatsApp</p>
                    <p className="text-lg font-semibold text-[var(--color-foreground)]">+91 98765 43210</p>
                  </div>
                  
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 hover-lift">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-info)]/10 mb-4">
                      <Ticket className="h-6 w-6 text-[var(--color-info)]" />
                    </div>
                    <p className="text-sm text-[var(--color-muted-foreground)]">Sample Ticket</p>
                    <p className="text-lg font-semibold text-[var(--color-foreground)]">IVC-2026-12345</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative border-y border-[var(--color-border)] bg-[var(--color-card)]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: CheckCircle, value: "10,000+", label: "Complaints Resolved", color: "text-[var(--color-success)]", bg: "bg-[var(--color-success)]/10" },
                { icon: Building2, value: "50+", label: "Departments", color: "text-[var(--color-info)]", bg: "bg-[var(--color-info)]/10" },
                { icon: Users, value: "98%", label: "Satisfaction", color: "text-[var(--color-accent)]", bg: "bg-[var(--color-accent)]/10" },
                { icon: Clock, value: "< 48hrs", label: "Response Time", color: "text-[var(--color-warning)]", bg: "bg-[var(--color-warning)]/10" },
              ].map((stat, idx) => (
                <div key={idx} className="group flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-all hover:border-[var(--color-accent)]/30">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-110`}>
                    <stat.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[var(--color-foreground)]">{stat.value}</p>
                    <p className="text-sm text-[var(--color-muted-foreground)]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="relative bg-[var(--color-background)] py-24">
          <div className="absolute inset-0 dot-pattern opacity-30" />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-[var(--color-accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--color-accent)] mb-4">
                Simple Process
              </span>
              <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-[var(--color-foreground)] sm:text-5xl text-balance">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                Four simple steps to resolve your civic complaint
              </p>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Phone, title: "Call or WhatsApp", desc: "Dial 1800-XXX-XXXX or send a WhatsApp message", step: 1 },
                { icon: Mic, title: "Describe Issue", desc: "Speak in Hindi, English, or Malwi", step: 2 },
                { icon: Ticket, title: "Get Ticket ID", desc: "Receive instant SMS & WhatsApp confirmation", step: 3 },
                { icon: Search, title: "Track Progress", desc: "Monitor status online or via WhatsApp", step: 4 },
              ].map(s => (
                <div key={s.step} className="group relative">
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all hover:border-[var(--color-accent)]/30 hover-lift h-full">
                    <div className="relative mb-6">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-muted)] text-[var(--color-accent)] transition-all group-hover:bg-[var(--color-accent)]/10">
                        <s.icon className="h-8 w-8" />
                      </div>
                      <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-[var(--color-primary)]">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-hind)] text-xl font-semibold text-[var(--color-foreground)] mb-3">{s.title}</h3>
                    <p className="text-[var(--color-muted-foreground)]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/how-it-works">
                <Button size="lg" variant="outline">
                  Learn More
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid - Bento Style */}
        <section className="relative border-t border-[var(--color-border)] bg-[var(--color-card)] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block rounded-full bg-[var(--color-secondary)]/10 px-4 py-1.5 text-sm font-medium text-[var(--color-secondary)] mb-4">
                Why Choose Us
              </span>
              <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-[var(--color-foreground)] sm:text-5xl text-balance">
                Built for Citizens
              </h2>
              <p className="mt-4 text-lg text-[var(--color-muted-foreground)] max-w-2xl mx-auto">
                Making civic engagement easier than ever before
              </p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Large feature card */}
              <div className="md:col-span-2 lg:col-span-1 lg:row-span-2 group rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-8 transition-all hover:border-[var(--color-accent)]/30">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] mb-6">
                  <Phone className="h-7 w-7" />
                </div>
                <h3 className="font-[family-name:var(--font-hind)] text-2xl font-semibold text-[var(--color-foreground)] mb-3">Voice-First Platform</h3>
                <p className="text-[var(--color-muted-foreground)] leading-relaxed mb-6">
                  No app download or form filling required. Just call and speak. Our AI-powered system understands you in multiple languages.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-[var(--color-muted)] px-3 py-1 text-xs font-medium text-[var(--color-muted-foreground)]">Hindi</span>
                  <span className="rounded-full bg-[var(--color-muted)] px-3 py-1 text-xs font-medium text-[var(--color-muted-foreground)]">English</span>
                  <span className="rounded-full bg-[var(--color-muted)] px-3 py-1 text-xs font-medium text-[var(--color-muted-foreground)]">Malwi</span>
                </div>
              </div>
              
              {/* Regular feature cards */}
              {[
                { icon: MessageCircle, title: "WhatsApp Support", desc: "Chat with us for instant updates and support" },
                { icon: Shield, title: "Transparent Tracking", desc: "Monitor your complaint status in real-time" },
                { icon: Zap, title: "AI-Powered", desc: "Smart classification for faster resolution" },
                { icon: Clock, title: "24/7 Available", desc: "Our helpline is always available for you" },
                { icon: Globe, title: "Multi-Language", desc: "Support in Hindi, English, and Malwi" },
                { icon: Star, title: "Citizen Feedback", desc: "Rate and improve our services" },
              ].map((feature, idx) => (
                <div key={idx} className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-all hover:border-[var(--color-accent)]/30">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-muted)] text-[var(--color-accent)] mb-4 transition-colors group-hover:bg-[var(--color-accent)]/10">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-hind)] text-lg font-semibold text-[var(--color-foreground)] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[var(--color-muted-foreground)]">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative overflow-hidden bg-[var(--color-background)] py-24">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)]/5 rounded-full blur-3xl" />
          
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-[var(--color-foreground)] sm:text-5xl text-balance">
              Ready to Make a Difference?
            </h2>
            <p className="mt-4 text-xl text-[var(--color-muted-foreground)]">
              Your complaint can improve Indore. Take action now!
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href="tel:1800XXXXXXX">
                <Button size="lg" className="text-base animate-pulse-glow">
                  <Phone className="h-5 w-5" />
                  Call Now
                </Button>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="text-base">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </Button>
              </a>
              <Link href="/check-status">
                <Button size="lg" variant="outline" className="text-base">
                  Track Status
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
