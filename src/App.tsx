import { useState } from "react";
import { ChevronDown } from "lucide-react";
import HeaderSection from "./components/HeaderSection";
import DomainInfoSection from "./components/DomainInfoSection";
import FooterSection from "./components/FooterSection";
import React from "react";

const App: React.FC = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="cookie-banner">
          <div className="cookie-banner-inner">
            <div className="cookie-banner-text">
              <h3 className="cookie-banner-title">We value your privacy</h3>
              <p className="cookie-banner-desc">
                We use cookies to enhance your browsing experience, serve
                personalized ads or content, and analyze our traffic. By
                clicking &quot;Accept All&quot;, you consent to our use of
                cookies.
              </p>
            </div>
            <div className="cookie-banner-btns">
              <button className="cookie-banner-btn cookie-banner-btn-outline">
                Customize
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <button className="cookie-banner-btn cookie-banner-btn-outline">
                Reject All
              </button>
              <button
                onClick={() => setShowCookieBanner(false)}
                className="cookie-banner-btn cookie-banner-btn-primary"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      <HeaderSection
        isFavorite={isFavorite}
        onToggleFavorite={() => setIsFavorite(!isFavorite)}
      />

      <DomainInfoSection
        isFavorite={isFavorite}
        onToggleFavorite={() => setIsFavorite(!isFavorite)}
        openFaq={openFaq}
        onToggleFaq={(index) => setOpenFaq(openFaq === index ? null : index)}
        cookiesAccepted={!showCookieBanner}
      />

      <FooterSection />

      {showCookieBanner && <div className="cookie-banner-spacer" />}
    </div>
  );
};

export default App;
