import { Shield } from "lucide-react";

function FooterSection() {
  return (
    <footer className="footer-wrapper mt-12">
      <div className="footer-inner">
        <div className="footer-columns">
          <div>
            <h4 className="footer-column-title">Shop</h4>
            <ul>
              <li>
                <a href="#" className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Payment plans
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  My account
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="footer-column-title">Safe and secure</h4>
            <ul>
              <li>
                <a href="#" className="footer-link">
                  Money back guarantee
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Escrow.com
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  NameBright.com
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="footer-column-title">Helpful Tips</h4>
            <ul>
              <li>
                <a href="#" className="footer-link">
                  Buying guide
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Case studies
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="footer-column-title">About us</h4>
            <ul>
              <li>
                <a href="#" className="footer-link">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Terms and conditions
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="footer-bottom">
          <div className="footer-payments">
            <div className="text-3xl font-bold">.com</div>
            <div className="text-xl">NameBright.com</div>
            <div className="flex items-center gap-2">
              <div className="footer-payment-box">VISA</div>
              <div className="footer-payment-box">MasterCard</div>
              <div className="footer-payment-box">AMEX</div>
              <div className="footer-payment-box">DISCOVER</div>
            </div>
            <div className="text-2xl font-bold">PayPal</div>
            <div className="flex items-center gap-1">
              <Shield className="w-8 h-8" />
              <span>ESCROW.COM</span>
            </div>
          </div>

          <div className="footer-copy">
            <p className="mb-1">
              Talk to a domain expert: +1-303-893-0552
            </p>
            <p>© 2025 HugeDomains.com. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;

