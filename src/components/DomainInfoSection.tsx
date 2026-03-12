import {
  Heart,
  ChevronRight,
  Play,
  Award,
  Rocket,
  ThumbsUp,
} from "lucide-react";

type MainContentProps = {
  isFavorite: boolean;
  onToggleFavorite: () => void;
  openFaq: number | null;
  onToggleFaq: (index: number) => void;
  cookiesAccepted: boolean;
};

const testimonials = [
  {
    name: "Dann Berg",
    date: "November 18, 2025",
    text: "Fast, easy, and painless.",
    avatar: "D",
  },
  {
    name: "Greg Shepard",
    date: "November 17, 2025",
    text: "Acquiring OakvilleMaids.com through HugeDomains was a good experience. We've operated our business on OakvilleMaids.ca for years, but securing the .com version was important to eliminate any customer confusion and strengthen our brand credibility. HugeDomains made the entire process easy! It was fast, clear, and hassle-free. We highly recommend them to any business looking to upgrade or protect their online presence.",
    avatar: "G",
  },
  {
    name: "Danny Bernard",
    date: "November 17, 2025",
    text: "Very smooth transaction, and the payment set up was just a life saver.",
    avatar: "D",
  },
  {
    name: "John Ziegler",
    date: "November 7, 2025",
    text: "Great experience! Very professional and have already been able to get the site moving forward.",
    avatar: "J",
  },
];

const faqs = [
  {
    question: "How do I transfer to another registrar such as GoDaddy?",
    answer: [
      "Yes, you can transfer your domain to any registrar or hosting company once you have purchased it. Since domain transfers are a manual process, it can take up to 5 days to transfer the domain.",
      "Domains purchased with payment plans are not eligible to transfer until all payments have been made. Please remember that our 30-day money back guarantee is void once a domain has been transferred.",
      {
        text: "For transfer instructions to GoDaddy, please ",
        link: "click here.",
        href: "#",
      },
    ],
  },
  {
    question: "How do I get the domain after the purchase?",
    answer:
      "After your payment is confirmed, you will receive an email with instructions on how to access your domain. The domain will be transferred to your account within 1-2 hours in most cases. You will have full control over the domain including DNS management and contact information.",
  },
  {
    question: "What comes with the domain name?",
    answer:
      "Your purchase includes the domain name itself, free privacy protection, and access to our easy-to-use domain management panel. You also get 24/7 customer support and our 30-day money back guarantee.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes! We offer flexible payment plans for many of our domains. You can choose to pay in monthly installments over 12, 24, or 36 months. This makes it easier to acquire premium domain names without a large upfront payment.",
  },
  {
    question: "How do I keep my personal information private?",
    answer:
      "We include free WHOIS privacy protection with every domain purchase. This service hides your personal contact information from the public WHOIS database, protecting you from spam and unwanted solicitations.",
  },
];

const relatedDomains = [
  { name: "BeSafeStaySafe.com", price: "$8,595" },
  { name: "SafeFoodSafe.com", price: "$3,995" },
  { name: "SafeTheSafe.com", price: "$2,095" },
];

const avatarColors = [
  "bg-violet-400",
  "bg-blue-800",
  "bg-red-800",
  "bg-green-600",
];

function MainContent({
  isFavorite,
  onToggleFavorite,
  openFaq,
  onToggleFaq,
  cookiesAccepted,
}: MainContentProps) {
  return (
    <main className="page-wrapper">
      <div className="main-layout">
        {/* Left Column */}
        <div className="main-left">
          {/* Domain Info */}
          <section className="section-block section-border-bottom">
            <h2 className="domain-title">SafetNails.com</h2>
            <p className="domain-price-row">
              This domain is for sale:{" "}
              <span className="domain-price">$3,695</span>
            </p>
            <div className="domain-meta-row">
              <Heart
                className={`w-5 h-5 cursor-pointer ${
                  isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
                }`}
                onClick={onToggleFavorite}
              />
              <span className="text-gray-600 text-[17px]">Favorite</span>
              <span className="domain-meta-separator">|</span>
              <span className="text-gray-600 text-[17px]">
                Hurry, 1 person has it in their cart
              </span>
            </div>
            <div className="domain-question-row">
              <p>
                Questions? Talk to a domain expert:{" "}
                <a href="tel:+13038930552" className="">
                  1-303-893-0552
                </a>
              </p>
            </div>
          </section>

          {/* Testimonials */}
          <section className="section-block section-border-top testimonials-wrapper">
            <h3 className="text-2xl section-title mb-6">
              Since 2005, we've helped thousands of people get the perfect
              domain name
            </h3>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="flex gap-4">
                  <div
                    className={`w-14 h-14 rounded-full ${
                      avatarColors[index % avatarColors.length]
                    } flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}
                  >
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="testimonial-text mb-2">
                      <span className="text-gray-400 text-2xl">❝</span>
                      {testimonial.text}
                      <span className="text-gray-400 text-2xl">❞</span>
                    </p>
                    <p className="testimonial-meta">
                      - {testimonial.name}, {testimonial.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="inline-block mt-6 text-blue-600 hover:underline font-medium"
            >
              See more testimonials
            </a>
          </section>

          {/* Our Promise */}
          <section className="section-block section-border-top">
            <h3 className="text-2xl section-title mb-6">Our promise to you</h3>
            <div className="space-y-6">
              <div className="promise-card">
                <h4 className="promise-card-title">
                  30-day money back guarantee
                </h4>
                <p className="promise-card-text">
                  HugeDomains provides a 100% satisfaction guarantee on every
                  domain name that we sell through our website. If you buy a
                  domain and are unhappy with it, we will accept the return
                  within 30 days and issue a full refund – no questions asked.
                </p>
              </div>
              <div className="promise-card">
                <h4 className="promise-card-title">
                  Quick delivery of the domain
                </h4>
                <p className="promise-card-text">
                  In most cases access to the domain will be available within
                  one to two hours of purchase, however access to domains
                  purchased after business hours will be available within the
                  next business day.
                </p>
              </div>
              <div className="promise-card">
                <h4 className="promise-card-title">Safe and secure shopping</h4>
                <p className="promise-card-text">
                  Your online safety and security is our top priority. We
                  understand the importance of protecting your personal
                  information.
                </p>
                <p className="promise-card-text mt-2">
                  We protect your information through SSL encryption technology,
                  providing the safest, most secure shopping experience
                  possible. Additionally, you may checkout with PayPal or
                  Escrow.com.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="section-block section-border-top">
            <div className="faq-header">
              <h3 className="text-2xl section-title">FAQs</h3>
              <a href="#" className="text-blue-600 hover:underline">
                See more FAQs
              </a>
            </div>
            <div>
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} className="faq-item">
                    <button
                      onClick={() => onToggleFaq(index)}
                      className="faq-question-btn"
                    >
                      <span
                        className={`faq-toggle-icon ${isOpen ? "open" : ""}`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className="font-medium pr-4">{faq.question}</span>
                    </button>
                    <div
                      className={`faq-answer ${
                        isOpen ? "faq-answer-open" : "faq-answer-closed"
                      }`}
                    >
                      {Array.isArray(faq.answer) ? (
                        faq.answer.map((para, i) =>
                          typeof para === "string" ? (
                            <p key={i}>{para}</p>
                          ) : (
                            <p key={i}>
                              {para.text}
                              <a href={para.href} className="faq-answer-link">
                                {para.link}
                              </a>
                            </p>
                          ),
                        )
                      ) : (
                        <p>{faq.answer}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Video Section */}
          <section className="section-block section-border-top">
            <div
              className="relative bg-gray-600 flex items-center justify-center overflow-hidden"
              style={{ width: 480, height: 270 }}
            >
              {cookiesAccepted ? (
                <iframe
                  title="Find out why a good domain name is important"
                  width="480"
                  height="270"
                  src="https://www.youtube.com/embed/bqLUp7GuUTg?rel=0&autoplay=0&showinfo=0"
                  frameBorder="0"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
                    <span className="text-5xl md:text-6xl font-bold text-white opacity-20">
                      Location Matters
                    </span>
                  </div>
                  <button className="relative z-10 bg-black bg-opacity-80 text-white px-4 py-3 flex items-center gap-2 hover:bg-opacity-90 transition-colors">
                    <Play className="w-5 h-5 fill-current" />
                    <span>Please accept cookies to access this content</span>
                  </button>
                </>
              )}
            </div>
            <p className="video-caption">
              Your Web address means everything – watch our video see why
            </p>
          </section>

          {/* Related Domains */}
          <section className="section-block section-border-top">
            <h3 className="text-2xl section-title mb-4">
              Other domains you might like
            </h3>
            <div className="space-y-3">
              {relatedDomains.map((domain, index) => (
                <div key={index} className="related-list-item">
                  <a href="#" className="related-link">
                    {domain.name}
                  </a>
                  <div className="flex items-center gap-4">
                    <span className="related-price">{domain.price}</span>
                    <button className="related-btn">
                      <ChevronRight className="w-4 h-4" />
                      See domain
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Stats */}
          <section className="section-block section-border-top">
            <h3 className="text-2xl section-title mb-4">Quick stats</h3>
            <div className="quick-stats-box">
              <div className="quick-stats-rows">
                <div className="quick-stats-row">
                  <span className="quick-stats-label">Domain length</span>
                  <span className="quick-stats-dots" />
                  <span className="quick-stats-value">10 characters</span>
                </div>
                <div className="quick-stats-row">
                  <span className="quick-stats-label">Keywords</span>
                  <span className="quick-stats-dots" />
                  <a href="#" className="quick-stats-value quick-stats-link">
                    Safet, Nails
                  </a>
                </div>
                <div className="quick-stats-row">
                  <span className="quick-stats-label">Base domain</span>
                  <span className="quick-stats-dots" />
                  <span className="quick-stats-value">SafetNails</span>
                </div>
                <div className="quick-stats-row">
                  <span className="quick-stats-label">TLD extension</span>
                  <span className="quick-stats-dots" />
                  <span className="quick-stats-value">.com</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Purchase Card */}
        <div className="main-right">
          <div className="sidebar-wrapper">
            <div className="purchase-card">
              <h3 className="purchase-card-title">SafetNails.com</h3>
              <div className="purchase-card-row">
                <span className="text-gray-800 font-medium">Buy now:</span>
                <span className="purchase-card-price">$3,695</span>
              </div>
              <button className="purchase-btn flex items-center justify-center gap-2">
                <ChevronRight className="w-5 h-5" />
                Buy now
              </button>
              <p className="purchase-or">or</p>
              <button className="purchase-btn flex items-center justify-center gap-2">
                <ChevronRight className="w-5 h-5" />
                Start payment plan
              </button>
              <p className="purchase-note">
                Only <span className="font-medium">$153.96/mo.</span> for 24
                months
              </p>
              <a href="#" className="purchase-link">
                See details
              </a>
            </div>

            {/* Features */}
            <div className="purchase-features">
              <div className="flex items-center gap-3">
                <Award className="w-10 h-10 text-gray-300" />
                <span className="text-gray-800 font-medium">
                  30-day money back guarantee
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Rocket className="w-10 h-10 text-gray-300" />
                <span className="text-gray-800 font-medium">
                  Take immediate ownership
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ThumbsUp className="w-10 h-10 text-gray-300" />
                <span className="text-gray-800 font-medium">
                  Safe and secure shopping
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MainContent;
