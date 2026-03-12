import { Search, Heart, ShoppingCart } from "lucide-react";

type HeaderSectionProps = {
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

function HeaderSection({ isFavorite, onToggleFavorite }: HeaderSectionProps) {
  return (
    <>
      {/* Header */}
      <header className="header-bar">
        <div className="header-container">
          <div className="header-logo">HugeDomains</div>
          <div className="header-right">
            <div className="header-search-wrapper">
              <Search className="header-search-icon" />
              <input type="text" className="header-search-input" />
            </div>
            <button className="header-search-button">Search</button>
            <a href="tel:+13038930552" className="header-phone">
              +1-303-893-0552
            </a>
          </div>
        </div>
      </header>

      {/* Top nav */}
      <nav className="top-nav">
        <div className="top-nav-inner">
          <div className="top-nav-links">
            <a href="#">Home</a>
            <span className="top-nav-separator">|</span>
            <a href="#">FAQs</a>
            <span className="top-nav-separator">|</span>
            <a href="#">About us</a>
            <span className="top-nav-separator">|</span>
            <a href="#">Contact us</a>
            <span className="top-nav-separator">|</span>
            <a href="#">My account</a>
          </div>
          <div className="top-nav-actions">
            <button onClick={onToggleFavorite} className="top-nav-icon-btn">
              <Heart
                className={`top-nav-icon ${
                  isFavorite ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </button>
            <button type="button" className="top-nav-icon-btn" aria-label="Shopping cart">
              <ShoppingCart className="top-nav-icon" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default HeaderSection;
