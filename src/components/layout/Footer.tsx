import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-primary-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Voice-Connect Indore</h3>
            <p className="text-sm text-gray-300">
              A voice-first civic complaint platform for Indore. Report issues by speaking, not typing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/check-status" className="hover:text-white transition-colors">Check Ticket Status</Link></li>
              <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs & Support</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Contact Info</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Helpline: 1800-XXX-XXXX<br />(Toll-free, 24/7)</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <span>support@voiceconnect.indore.gov.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Indore Municipal Corporation,<br />M.G. Road, Indore, M.P. 452001</span>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Languages</h3>
            <p className="text-sm text-gray-300 mb-3">Supported on call: Hindi, English, Malwi</p>
            <p className="text-sm text-gray-300">Website: English / Hindi</p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-600 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Indore Municipal Corporation. Indore Voice-Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
