"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "general", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: "", email: "", phone: "", subject: "general", message: "" });
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-[family-name:var(--font-hind)] text-3xl font-bold text-[var(--color-foreground)]">Contact Us</h1>
          <p className="mt-2 text-[var(--color-muted-foreground)]">Get in touch with the Voice-Connect team</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <Card>
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <Send className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-foreground)]">Message Sent!</h3>
                  <p className="mt-2 text-[var(--color-muted-foreground)]">Thank you for reaching out. We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                    <Input label="Email *" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91-XXXXX-XXXXX" />
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-[var(--color-foreground)]">Subject</label>
                      <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                        className="w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20">
                        <option value="general">General Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="technical">Technical Issue</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-[var(--color-foreground)]">Message *</label>
                    <textarea required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-[var(--color-border)] bg-white px-3 py-2 text-sm focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 min-h-[120px]"
                      placeholder="Describe your inquiry..." />
                  </div>
                  <Button type="submit" size="lg"><Send className="h-4 w-4" /> Send Message</Button>
                </form>
              )}
            </Card>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 lg:col-span-2">
            <Card>
              <h3 className="mb-4 font-[family-name:var(--font-hind)] text-lg font-bold">Contact Information</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-[var(--color-primary)]" />
                  <div>
                    <p className="font-medium">Helpline</p>
                    <p className="text-[var(--color-muted-foreground)]">1800-XXX-XXXX (Toll-free)</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-[var(--color-primary)]" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-[var(--color-muted-foreground)]">support@voiceconnect.indore.gov.in</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-[var(--color-primary)]" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-[var(--color-muted-foreground)]">Indore Municipal Corporation,<br />M.G. Road, Indore, M.P. 452001</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-[var(--color-primary)]" />
                  <div>
                    <p className="font-medium">Office Hours</p>
                    <p className="text-[var(--color-muted-foreground)]">Mon - Sat: 9:00 AM - 6:00 PM<br />Helpline: 24/7</p>
                  </div>
                </li>
              </ul>
            </Card>

            <Card>
              <h3 className="mb-4 font-[family-name:var(--font-hind)] text-lg font-bold">Connect With Us</h3>
              <div className="flex gap-3">
                <a href="https://wa.me/911800XXXXXXX" target="_blank" rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors" aria-label="WhatsApp">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
