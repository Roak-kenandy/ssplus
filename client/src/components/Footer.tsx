import { Share2, Globe, MessageCircle } from 'lucide-react'
import TermsAccordion from './TermsAccordion'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer id="support" className="mt-auto">
      <TermsAccordion />

      <div className="bg-ss-grey-light border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="mb-3">
                <Logo size="sm" linkToHome={false} />
              </div>
              <p className="text-sm text-ss-grey leading-relaxed">
                Seamless Payments, Rewarding You.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-ss-navy mb-3 text-sm">Support</h4>
              <ul className="space-y-2 text-sm text-ss-grey">
                <li><a href="#" className="hover:text-ss-blue transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-ss-blue transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-ss-navy mb-3 text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-ss-grey">
                <li><a href="https://ssplus.mv/" target="_blank" rel="noopener noreferrer" className="hover:text-ss-blue transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-ss-blue transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-ss-navy mb-3 text-sm">Legal</h4>
              <ul className="space-y-2 text-sm text-ss-grey">
                <li><a href="#" className="hover:text-ss-blue transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-ss-blue transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ss-grey">© 2026 SS PLUS. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-ss-grey mr-1">Follow Us</span>
              {[Share2, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-ss-grey hover:text-ss-blue hover:border-ss-blue transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
