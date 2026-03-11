import { useState } from "react";
import HeaderSection from "./components/HeaderSection";
import MainContent from "./components/MainContent";
import FooterSection from "./components/FooterSection";

const App: React.FC = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-2">
                We value your privacy
              </h3>
              <p className="text-sm text-gray-600">
                We use cookies to enhance your browsing experience, serve
                personalized ads or content, and analyze our traffic. By
                clicking "Accept All", you consent to our use of cookies.
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50 transition-colors">
                Customize
              </button>
              <button className="px-4 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50 transition-colors">
                Reject All
              </button>
              <button
                onClick={() => setShowCookieBanner(false)}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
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

      <MainContent
        isFavorite={isFavorite}
        onToggleFavorite={() => setIsFavorite(!isFavorite)}
        openFaq={openFaq}
        onToggleFaq={(index) => setOpenFaq(openFaq === index ? null : index)}
      />

      <FooterSection />

      {/* Spacer for cookie banner */}
      {showCookieBanner && <div className="h-32" />}
    </div>
  );
};

export default App;
