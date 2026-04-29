import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Phone, Mic, Ticket, Search, ArrowRight, CheckCircle, Users, Clock, Building2, MessageCircle, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        {/* Hero Section with Gradient Animation */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary)] via-[#1a7a8a] to-[var(--color-accent-dark)] text-white">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
          </div>
          
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                  </span>
                  <span className="text-sm font-medium">Available 24/7</span>
                </div>
                
                <h1 className="font-[family-name:var(--font-hind)] text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl animate-fade-in">
                  Your Voice,<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                    Your City
                  </span>
                </h1>
                
                <p className="mt-4 font-[family-name:var(--font-hind)] text-2xl text-white/90 sm:text-3xl">
                  आपकी आवाज़, आपका शहर
                </p>
                
                <p className="mt-6 text-lg leading-relaxed text-white/90 sm:text-xl">
                  Report civic issues in Indore with just a phone call or WhatsApp message. No app needed, no forms to fill.
                </p>
                
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="tel:1800XXXXXXX">
                    <Button size="lg" className="bg-white text-[var(--color-primary)] hover:bg-gray-100 text-base shadow-2xl transform hover:scale-105 transition-all">
                      <Phone className="h-5 w-5" /> Call Now: 1800-XXX-XXXX
                    </Button>
                  </a>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-green-500 text-white hover:bg-green-600 text-base shadow-2xl transform hover:scale-105 transition-all">
                      <MessageCircle className="h-5 w-5" /> WhatsApp
                    </Button>
                  </a>
                  <Link href="/check-status">
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[var(--color-primary)] text-base backdrop-blur-sm">
                      Check Status <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Hero Visual */}
              <div className="hidden lg:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 rounded-3xl backdrop-blur-sm border border-white/20 p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                        <div className="h-12 w-12 rounded-full bg-green-500 flex items-center justify-center">
                          <Phone className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-semibold">Voice Call</p>
                          <p className="text-sm text-white/80">1800-XXX-XXXX</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                        <div className="h-12 w-12 rounded-full bg-green-600 flex items-center justify-center">
                          <MessageCircle className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-semibold">WhatsApp</p>
                          <p className="text-sm text-white/80">+91 98765 43210</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                        <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center">
                          <Ticket className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-semibold">Ticket ID</p>
                          <p className="text-sm text-white/80">IVC-2026-12345</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Floating Helpline Card */}
        <section className="relative -mt-12 z-10 mx-auto max-w-5xl px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-2xl border border-gray-100 hover:shadow-3xl transition-shadow">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] shrink-0 shadow-lg">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Toll-Free Helpline</p>
                <p className="text-3xl font-bold text-[var(--color-primary)]">1800-XXX-XXXX</p>
                <p className="text-sm text-green-600 font-medium mt-1">✓ Available 24/7</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-2xl border border-gray-100 hover:shadow-3xl transition-shadow">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 shrink-0 shadow-lg">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">WhatsApp</p>
                <p className="text-3xl font-bold text-green-600">+91 98765 43210</p>
                <p className="text-sm text-green-600 font-medium mt-1">✓ Instant Response</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: CheckCircle, value: "10,000+", label: "Complaints Resolved", color: "from-green-500 to-green-600", bgColor: "bg-green-50" },
              { icon: Building2, value: "50+", label: "Departments", color: "from-[var(--color-primary)] to-[var(--color-primary-light)]", bgColor: "bg-blue-50" },
              { icon: Users, value: "98%", label: "Satisfaction", color: "from-[var(--color-accent)] to-[var(--color-accent-dark)]", bgColor: "bg-purple-50" },
              { icon: Clock, value: "< 48hrs", label: "Response Time", color: "from-orange-500 to-orange-600", bgColor: "bg-orange-50" },
            ].map((stat, idx) => (
              <div key={idx} className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 transform hover:-translate-y-2">
                <div className={`absolute inset-0 ${stat.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative">
                  <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg transform group-hover:scale-110 transition-transform`}>
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-4xl font-bold text-[var(--color-foreground)] text-center">{stat.value}</p>
                  <p className="text-sm font-medium text-gray-600 text-center mt-2">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-gradient-to-b from-gray-50 to-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-[var(--color-foreground)]">How It Works</h2>
              <p className="mt-4 text-lg text-gray-600">Four simple steps to resolve your civic complaint</p>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Phone, title: "Call or WhatsApp", desc: "Dial 1800-XXX-XXXX or send a WhatsApp message", step: 1, color: "from-blue-500 to-blue-600" },
                { icon: Mic, title: "Describe Issue", desc: "Speak in Hindi, English, or Malwi", step: 2, color: "from-purple-500 to-purple-600" },
                { icon: Ticket, title: "Get Ticket ID", desc: "Receive instant SMS & WhatsApp confirmation", step: 3, color: "from-green-500 to-green-600" },
                { icon: Search, title: "Track Progress", desc: "Monitor status online or via WhatsApp", step: 4, color: "from-orange-500 to-orange-600" },
              ].map(s => (
                <div key={s.step} className="relative group">
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 transform hover:-translate-y-2">
                    <div className="relative">
                      <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                        <s.icon className="h-10 w-10 text-white" />
                      </div>
                      <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 text-sm font-bold text-white shadow-lg">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-hind)] text-xl font-bold text-center mb-3">{s.title}</h3>
                    <p className="text-gray-600 text-center">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/how-it-works">
                <Button size="lg" variant="outline" className="border-2 transform hover:scale-105 transition-all">
                  Learn More <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-[var(--color-foreground)]">Why Choose Us?</h2>
              <p className="mt-4 text-lg text-gray-600">Making civic engagement easier than ever</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Phone,
                  title: "Voice-First",
                  desc: "No app download or form filling required. Just call and speak.",
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  icon: MessageCircle,
                  title: "WhatsApp Support",
                  desc: "Chat with us on WhatsApp for instant updates and support.",
                  gradient: "from-green-500 to-green-600"
                },
                {
                  icon: Shield,
                  title: "Transparent",
                  desc: "Track your complaint in real-time with full transparency.",
                  gradient: "from-purple-500 to-purple-600"
                },
                {
                  icon: Star,
                  title: "AI-Powered",
                  desc: "Smart classification and routing for faster resolution.",
                  gradient: "from-orange-500 to-orange-600"
                },
                {
                  icon: Clock,
                  title: "24/7 Available",
                  desc: "Our helpline is available round the clock, every day.",
                  gradient: "from-pink-500 to-pink-600"
                },
                {
                  icon: Users,
                  title: "Multi-Language",
                  desc: "Support for Hindi, English, and Malwi languages.",
                  gradient: "from-teal-500 to-teal-600"
                }
              ].map((feature, idx) => (
                <div key={idx} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 transform hover:-translate-y-2">
                  <div className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-[family-name:var(--font-hind)] text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-dark)] to-[#c43e4f] py-16">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          </div>
          
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-hind)] text-4xl font-bold text-white sm:text-5xl">
              Ready to Make a Difference?
            </h2>
            <p className="mt-4 text-xl text-white/90">
              Your complaint can improve Indore. Take action now!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="tel:1800XXXXXXX">
                <Button size="lg" className="bg-white text-[var(--color-accent-dark)] hover:bg-gray-100 text-base font-bold shadow-2xl transform hover:scale-105 transition-all">
                  <Phone className="h-5 w-5" /> Call Now
                </Button>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-500 text-white hover:bg-green-600 text-base font-bold shadow-2xl transform hover:scale-105 transition-all">
                  <MessageCircle className="h-5 w-5" /> WhatsApp
                </Button>
              </a>
              <Link href="/check-status">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[var(--color-accent-dark)]">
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
