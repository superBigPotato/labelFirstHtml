import { useState } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  ChevronRight,
  Shield,
  Rocket,
  ThumbsUp,
  Award,
  Play,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const App: React.FC = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(true);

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
      answer:
        "Transferring your domain to another registrar is a straightforward process. After purchase, you will receive detailed instructions on how to initiate the transfer. Typically, you will need to unlock the domain, obtain an authorization code, and then submit a transfer request to your new registrar.",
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

      {/* Header */}
      <header className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-shadow">
              HugeDomains
            </h1>
            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search domains..."
                  className="pl-8 pr-4 py-1 rounded text-gray-900 w-48"
                />
              </div>
              <button className="bg-white text-gray-900 px-3 py-1 rounded hover:bg-gray-100 transition-colors">
                Search
              </button>
              <span className="hidden md:inline text-sm">+1-303-893-0552</span>
            </div>
          </div>
        </div>
        <nav className="bg-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-gray-900">
                <a
                  href="#"
                  className="hover:text-primary transition-colors font-medium"
                >
                  Home
                </a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQs
                </a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-primary transition-colors">
                  About us
                </a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact us
                </a>
                <span className="text-gray-400">|</span>
                <a href="#" className="hover:text-primary transition-colors">
                  My account
                </a>
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Heart
                    className={`w-6 h-6 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                  />
                </button>
                <ShoppingCart className="w-6 h-6 text-gray-400 hover:text-primary transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Domain Info */}
            <section className="border-b border-gray-300 pb-6">
              <h2 className="text-4xl md:text-5xl font-bold text-green-600 mb-4">
                SafetNails.com
              </h2>
              <p className="text-xl md:text-2xl mb-4">
                This domain is for sale:{" "}
                <span className="text-green-600 font-bold text-2xl">
                  $3,695
                </span>
              </p>
              <div className="flex items-center gap-2 mb-4">
                <Heart
                  className={`w-5 h-5 cursor-pointer ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`}
                  onClick={() => setIsFavorite(!isFavorite)}
                />
                <span className="text-gray-600">Favorite</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">
                  Hurry, 1 person has it in their cart
                </span>
              </div>
              <div className="border-t border-gray-300 pt-4 mt-4">
                <p className="text-gray-700">
                  Questions? Talk to a domain expert:{" "}
                  <a
                    href="tel:+13038930552"
                    className="text-blue-600 hover:underline"
                  >
                    1-303-893-0552
                  </a>
                </p>
              </div>
            </section>

            {/* Testimonials */}
            <section className="border-t border-gray-300 pt-6">
              <h3 className="text-2xl text-primary mb-6">
                Since 2005, we've helped thousands of people get the perfect
                domain name
              </h3>
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="flex gap-4">
                    <div
                      className={`w-14 h-14 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}
                    >
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 text-lg mb-2">
                        <span className="text-gray-400 text-2xl">❝</span>
                        {testimonial.text}
                        <span className="text-gray-400 text-2xl">❞</span>
                      </p>
                      <p className="text-gray-500 text-sm">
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
            <section className="border-t border-gray-300 pt-8">
              <h3 className="text-2xl text-primary mb-6">Our promise to you</h3>
              <div className="space-y-6">
                <div className="bg-gray-100 border border-gray-300 p-6 md:p-8">
                  <h4 className="text-xl md:text-2xl text-gray-800 mb-4">
                    30-day money back guarantee
                  </h4>
                  <p className="text-gray-800 leading-relaxed">
                    HugeDomains provides a 100% satisfaction guarantee on every
                    domain name that we sell through our website. If you buy a
                    domain and are unhappy with it, we will accept the return
                    within 30 days and issue a full refund – no questions asked.
                  </p>
                </div>
                <div className="bg-gray-100 border border-gray-300 p-6 md:p-8">
                  <h4 className="text-xl md:text-2xl text-gray-800 mb-4">
                    Quick delivery of the domain
                  </h4>
                  <p className="text-gray-800 leading-relaxed">
                    In most cases access to the domain will be available within
                    one to two hours of purchase, however access to domains
                    purchased after business hours will be available within the
                    next business day.
                  </p>
                </div>
                <div className="bg-gray-100 border border-gray-300 p-6 md:p-8">
                  <h4 className="text-xl md:text-2xl text-gray-800 mb-4">
                    Safe and secure shopping
                  </h4>
                  <p className="text-gray-800 leading-relaxed">
                    Your online safety and security is our top priority. We
                    understand the importance of protecting your personal
                    information.
                  </p>
                  <p className="text-gray-800 leading-relaxed mt-4">
                    We protect your information through SSL encryption
                    technology, providing the safest, most secure shopping
                    experience possible. Additionally, you may checkout with
                    PayPal or Escrow.com.
                  </p>
                </div>
              </div>
            </section>

            {/* FAQs */}
            <section className="border-t border-gray-300 pt-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl text-primary">FAQs</h3>
                <a href="#" className="text-blue-600 hover:underline">
                  See more FAQs
                </a>
              </div>
              <div className="space-y-2">
                {faqs.map((faq, index) => (
                  <div key={index} className="border border-gray-200">
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="w-full flex items-center justify-between p-4 bg-primary text-white hover:bg-primary-dark transition-colors text-left"
                    >
                      <span className="font-medium pr-4">{faq.question}</span>
                      {openFaq === index ? (
                        <ChevronUp className="w-5 h-5 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 flex-shrink-0" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="p-4 bg-white border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Video Section */}
            <section className="border-t border-gray-300 pt-8">
              <div className="relative bg-gray-600 aspect-video max-w-lg flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center">
                  <span className="text-5xl md:text-6xl font-bold text-white opacity-20">
                    Location Matters
                  </span>
                </div>
                <button className="relative z-10 bg-black bg-opacity-80 text-white px-4 py-3 flex items-center gap-2 hover:bg-opacity-90 transition-colors">
                  <Play className="w-5 h-5 fill-current" />
                  <span>Please accept cookies to access this content</span>
                </button>
              </div>
              <p className="mt-2 text-gray-800 font-medium">
                Your Web address means everything – watch our video see why
              </p>
            </section>

            {/* Related Domains */}
            <section className="border-t border-gray-300 pt-8">
              <h3 className="text-2xl text-primary mb-4">
                Other domains you might like
              </h3>
              <div className="space-y-3">
                {relatedDomains.map((domain, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-100 border border-gray-300 p-4 hover:bg-gray-50 transition-colors"
                  >
                    <a
                      href="#"
                      className="text-blue-600 hover:underline font-medium"
                    >
                      {domain.name}
                    </a>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-800 font-medium">
                        {domain.price}
                      </span>
                      <button className="bg-green-600 text-white px-4 py-1 flex items-center gap-1 hover:bg-green-700 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                        See domain
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Stats */}
            <section className="border-t border-gray-300 pt-8">
              <h3 className="text-2xl text-primary mb-4">Quick stats</h3>
              <div className="bg-gray-100 border border-gray-300 p-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800">Domain length</span>
                    <span className="text-gray-800 font-medium">
                      10 characters
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800">Keywords</span>
                    <a href="#" className="text-blue-600 hover:underline">
                      Safet, Nails
                    </a>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800">Base domain</span>
                    <span className="text-gray-800">SafetNails</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-800">TLD extension</span>
                    <span className="text-gray-800">.com</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Purchase Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-gray-100 border border-gray-300 p-6">
                <h3 className="text-xl text-green-600 mb-2">SafetNails.com</h3>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-800 font-medium">Buy now:</span>
                  <span className="text-green-600 font-bold text-xl">
                    $3,695
                  </span>
                </div>
                <button className="w-full bg-green-600 text-white py-3 font-bold text-lg flex items-center justify-center gap-2 hover:bg-green-700 transition-colors mb-3">
                  <ChevronRight className="w-5 h-5" />
                  Buy now
                </button>
                <p className="text-gray-800 font-medium mb-2">or</p>
                <button className="w-full bg-green-600 text-white py-3 font-bold text-lg flex items-center justify-center gap-2 hover:bg-green-700 transition-colors mb-4">
                  <ChevronRight className="w-5 h-5" />
                  Start payment plan
                </button>
                <p className="text-gray-800 text-sm">
                  Only <span className="font-medium">$153.96/mo.</span> for 24
                  months
                </p>
                <a href="#" className="text-blue-600 text-sm hover:underline">
                  See details
                </a>
              </div>

              {/* Features */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <Award className="w-10 h-10 text-gray-300" />
                  <span className="text-gray-800 font-medium">
                    30-day money back guarantee
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <Rocket className="w-10 h-10 text-gray-300" />
                  <span className="text-gray-800 font-medium">
                    Take immediate ownership
                  </span>
                </div>
                <div className="flex items-center gap-4">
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

      {/* Footer */}
      <footer className="bg-primary text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold mb-4 text-lg">Shop</h4>
              <ul className="space-y-2 text-white text-opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Payment plans
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    My account
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Safe and secure</h4>
              <ul className="space-y-2 text-white text-opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Money back guarantee
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Escrow.com
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    NameBright.com
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Helpful Tips</h4>
              <ul className="space-y-2 text-white text-opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Buying guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Case studies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">About us</h4>
              <ul className="space-y-2 text-white text-opacity-90">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Contact us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Terms and conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Privacy policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="border-t border-white border-opacity-30 pt-8">
            <div className="flex flex-wrap items-center justify-center gap-8 mb-8">
              <div className="text-3xl font-bold">.com</div>
              <div className="text-xl">NameBright.com</div>
              <div className="flex items-center gap-2">
                <div className="border border-white p-1">VISA</div>
                <div className="border border-white p-1">MasterCard</div>
                <div className="border border-white p-1">AMEX</div>
                <div className="border border-white p-1">DISCOVER</div>
              </div>
              <div className="text-2xl font-bold">PayPal</div>
              <div className="flex items-center gap-1">
                <Shield className="w-8 h-8" />
                <span>ESCROW.COM</span>
              </div>
            </div>

            <div className="text-center text-white text-opacity-90">
              <p className="text-lg mb-1">
                Talk to a domain expert: +1-303-893-0552
              </p>
              <p className="text-sm">
                © 2025 HugeDomains.com. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Spacer for cookie banner */}
      {showCookieBanner && <div className="h-32" />}
    </div>
  );
};

export default App;
