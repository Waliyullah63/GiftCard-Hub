/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useNavigate
} from 'react-router-dom';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ArrowRight, 
  Gamepad2, 
  Smartphone, 
  Music, 
  Monitor,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Zap,
  Ticket,
  LifeBuoy,
  MessageSquare,
  FileText,
  Mail
} from 'lucide-react';
import { GIFT_CARDS, GiftCard } from './constants';

// --- Shared Components ---

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Store', path: '/' },
    { name: 'Redeem', path: '/redeem' },
    { name: 'Support', path: '/support' },
  ];

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <CreditCard size={24} />
            </div>
            <span className="text-xl font-display font-bold tracking-tight">GiftCard<span className="text-indigo-600">Hub</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <ShoppingBag size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass border-b border-slate-200 absolute top-16 left-0 w-full z-40 p-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-2 font-medium transition-colors ${
                    location.pathname === link.path ? 'text-indigo-600' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-6">
            <CreditCard size={24} className="text-indigo-400" />
            <span className="text-xl font-display font-bold tracking-tight">GiftCardHub</span>
          </div>
          <p className="text-sm leading-relaxed">
            The most trusted platform for digital gift cards. Instant delivery, secure payments, and 24/7 support.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Platforms</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Steam Store</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Xbox Live</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">PlayStation Store</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Apple App Store</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/support" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/support" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/support" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/support" className="hover:text-white transition-colors">Contact Support</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-6">Newsletter</h4>
          <p className="text-sm mb-4">Get the latest deals and updates.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-slate-800 border-none rounded-xl px-4 py-2 text-sm w-full focus:ring-2 focus:ring-indigo-500"
            />
            <button className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>© 2026 GiftCardHub. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">Discord</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Page Components ---

const StorePage = ({ onAddToCart }: { onAddToCart: (card: GiftCard) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = ['All', 'Steam', 'Xbox', 'App Store', 'PlayStation', 'Nintendo', 'Spotify'];

  const filteredCards = useMemo(() => {
    return GIFT_CARDS.filter(card => {
      const matchesCategory = selectedCategory === 'All' || card.platform === selectedCategory;
      const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            card.platform.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-400 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-400 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} /> Instant Delivery
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 mb-6">
              Your Gateway to <span className="gradient-text">Digital Entertainment</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
              Get instant access to your favorite games, music, and apps with our secure gift card store. Digital codes delivered straight to your inbox.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#store" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                Browse Store <ArrowRight size={20} />
              </a>
              <Link to="/support" className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                How it Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="text-amber-500" />, title: "Instant Delivery", desc: "Codes are delivered immediately after payment." },
              { icon: <ShieldCheck className="text-emerald-500" />, title: "Secure Payment", desc: "Your transactions are protected with bank-level security." },
              { icon: <CheckCircle2 className="text-indigo-500" />, title: "100% Authentic", desc: "All our gift cards are sourced directly from authorized providers." }
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="p-3 bg-white rounded-xl shadow-sm">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Section */}
      <section id="store" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900">Popular Gift Cards</h2>
            <p className="text-slate-500 mt-2">Choose from our wide selection of digital codes.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCards.map((card) => (
              <motion.div
                layout
                key={card.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 card-shadow hover:shadow-xl hover:shadow-indigo-500/5 transition-all flex flex-col"
              >
                <div className={`relative h-48 bg-linear-to-br ${card.color} p-6 flex flex-col justify-between overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="flex justify-between items-start relative z-10">
                    <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
                      {card.platform === 'Steam' && <Monitor size={20} />}
                      {card.platform === 'Xbox' && <Gamepad2 size={20} />}
                      {card.platform === 'App Store' && <Smartphone size={20} />}
                      {card.platform === 'PlayStation' && <Gamepad2 size={20} />}
                      {card.platform === 'Nintendo' && <Gamepad2 size={20} />}
                      {card.platform === 'Spotify' && <Music size={20} />}
                    </div>
                    <span className="text-white/80 text-xs font-bold uppercase tracking-widest">{card.platform}</span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-white font-bold text-xl leading-tight">{card.name}</h3>
                    <p className="text-white/70 text-sm mt-1">Digital Delivery</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-slate-500 text-sm line-clamp-2 mb-6 flex-grow">
                    {card.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-display font-bold text-slate-900">${card.price}</span>
                    <button 
                      onClick={() => onAddToCart(card)}
                      className="p-3 bg-slate-900 text-white rounded-xl hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-200"
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCards.length === 0 && (
          <div className="py-20 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No cards found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search or category filters.</p>
          </div>
        )}
      </section>
    </>
  );
};

const RedeemPage = () => {
  const [code, setCode] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [redeemStatus, setRedeemStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    
    setIsRedeeming(true);
    // Simulate API call
    setTimeout(() => {
      setIsRedeeming(false);
      if (code.length === 12) {
        setRedeemStatus('success');
      } else {
        setRedeemStatus('error');
      }
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-6">
          <Ticket size={32} />
        </div>
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Redeem Your Code</h1>
        <p className="text-slate-600">Enter your 12-digit gift card code below to add funds to your account.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 card-shadow border border-slate-100">
        <form onSubmit={handleRedeem} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Gift Card Code</label>
            <input 
              type="text" 
              placeholder="XXXX-XXXX-XXXX"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-xl font-mono tracking-widest focus:ring-2 focus:ring-indigo-500 text-center"
              maxLength={14}
            />
          </div>

          <button 
            disabled={isRedeeming}
            className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
              isRedeeming ? 'bg-slate-200 text-slate-400' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700'
            }`}
          >
            {isRedeeming ? 'Processing...' : 'Redeem Code'}
          </button>
        </form>

        <AnimatePresence>
          {redeemStatus === 'success' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-emerald-50 text-emerald-700 rounded-xl flex items-center gap-3"
            >
              <CheckCircle2 size={20} />
              <span className="font-medium">Success! $50 has been added to your wallet.</span>
            </motion.div>
          )}
          {redeemStatus === 'error' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-3"
            >
              <X size={20} />
              <span className="font-medium">Invalid code. Please check and try again.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-2">Where is my code?</h3>
          <p className="text-sm text-slate-500">Your code was sent to your registered email address immediately after purchase. Check your spam folder if you can't find it.</p>
        </div>
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-2">Need help?</h3>
          <p className="text-sm text-slate-500">If you're having trouble redeeming your code, please contact our support team for assistance.</p>
        </div>
      </div>
    </div>
  );
};

const SupportPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">How can we help?</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">Search our knowledge base or get in touch with our support specialists.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { icon: <MessageSquare />, title: "Live Chat", desc: "Average response time: 2 mins", action: "Start Chat" },
          { icon: <Mail />, title: "Email Support", desc: "Average response time: 4 hours", action: "Send Email" },
          { icon: <LifeBuoy />, title: "Help Center", desc: "Browse articles and tutorials", action: "View Articles" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 card-shadow text-center">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
            <p className="text-slate-500 text-sm mb-6">{item.desc}</p>
            <button className="w-full py-3 bg-slate-50 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors">
              {item.action}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[2rem] p-8 lg:p-16 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -mr-48 -mt-48" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                { q: "How long does delivery take?", a: "Codes are delivered instantly to your email after successful payment." },
                { q: "Can I get a refund?", a: "Due to the nature of digital products, gift cards are non-refundable once the code has been delivered." },
                { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, and Apple Pay." }
              ].map((faq, i) => (
                <div key={i} className="border-b border-white/10 pb-6 last:border-0">
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-indigo-400" /> {faq.q}
                  </h4>
                  <p className="text-slate-400 text-sm">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-xl font-bold mb-6">Contact Form</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="bg-white/10 border-white/10 rounded-xl px-4 py-3 text-sm w-full focus:ring-2 focus:ring-indigo-500 placeholder:text-white/30" />
                <input type="email" placeholder="Email" className="bg-white/10 border-white/10 rounded-xl px-4 py-3 text-sm w-full focus:ring-2 focus:ring-indigo-500 placeholder:text-white/30" />
              </div>
              <input type="text" placeholder="Subject" className="bg-white/10 border-white/10 rounded-xl px-4 py-3 text-sm w-full focus:ring-2 focus:ring-indigo-500 placeholder:text-white/30" />
              <textarea placeholder="Message" rows={4} className="bg-white/10 border-white/10 rounded-xl px-4 py-3 text-sm w-full focus:ring-2 focus:ring-indigo-500 placeholder:text-white/30" />
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <span className="text-indigo-600 font-bold uppercase tracking-wider text-sm">Our Story</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-6 leading-tight">
            We're on a mission to simplify <span className="gradient-text">digital gifting</span>.
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Founded in 2026, GiftCardHub started with a simple idea: purchasing digital gift cards should be as fast and secure as the platforms they power. Today, we serve thousands of customers worldwide, providing instant access to the world's most popular digital services.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-display font-bold text-slate-900">50k+</h3>
              <p className="text-slate-500 text-sm">Happy Customers</p>
            </div>
            <div>
              <h3 className="text-3xl font-display font-bold text-slate-900">100k+</h3>
              <p className="text-slate-500 text-sm">Cards Delivered</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-[3rem] overflow-hidden card-shadow">
            <img src="https://picsum.photos/seed/team/800/800" alt="Our Team" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-8 -left-8 glass p-8 rounded-3xl card-shadow max-w-xs">
            <p className="text-slate-600 italic">"The fastest way to get your game on. Period."</p>
            <p className="mt-4 font-bold text-slate-900">— Alex Rivera, Founder</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] p-12 lg:p-20 border border-slate-100 card-shadow">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-slate-900">Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Speed", desc: "We believe in instant gratification. No waiting, just playing." },
            { title: "Security", desc: "Your data and payments are protected by the highest industry standards." },
            { title: "Simplicity", desc: "A frictionless experience from browsing to redemption." }
          ].map((value, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
              <p className="text-slate-500 leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 lg:py-24">
      <h1 className="text-4xl font-display font-bold text-slate-900 mb-8">Privacy Policy</h1>
      <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you make a purchase, create an account, or contact our support team. This may include your name, email address, and payment information.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
          <p>We use the information we collect to process your transactions, deliver your digital codes, and provide customer support. We may also use your email to send you updates about your order or promotional offers if you've opted in.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Data Security</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information. Your sensitive information is encrypted via Secure Socket Layer (SSL) technology.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Third-Party Disclosure</h2>
          <p>We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except for the purpose of processing your payment and delivering your order.</p>
        </section>
      </div>
    </div>
  );
};

const TermsPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 lg:py-24">
      <h1 className="text-4xl font-display font-bold text-slate-900 mb-8">Terms of Service</h1>
      <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using GiftCardHub, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Digital Products</h2>
          <p>All gift cards sold on our platform are digital products. Once a code has been delivered to your email, the transaction is considered final and non-refundable.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">3. User Accounts</h2>
          <p>You are responsible for maintaining the confidentiality of your account and password. GiftCardHub reserves the right to refuse service or terminate accounts at our sole discretion.</p>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Limitation of Liability</h2>
          <p>GiftCardHub shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our services.</p>
        </section>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [cart, setCart] = useState<GiftCard[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll to top on route change
  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  const addToCart = (card: GiftCard) => {
    setCart(prev => [...prev, card]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const totalCartPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<StorePage onAddToCart={addToCart} />} />
            <Route path="/redeem" element={<RedeemPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-slate-400 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 text-white mb-6">
                  <CreditCard size={24} className="text-indigo-400" />
                  <span className="text-xl font-display font-bold tracking-tight">GiftCardHub</span>
                </div>
                <p className="text-sm leading-relaxed">
                  The most trusted platform for digital gift cards. Instant delivery, secure payments, and 24/7 support.
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Platforms</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link to="/" className="hover:text-white transition-colors">Steam Store</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">Xbox Live</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">PlayStation Store</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">Apple App Store</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Company</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  <li><Link to="/support" className="hover:text-white transition-colors">Contact Support</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Newsletter</h4>
                <p className="text-sm mb-4">Get the latest deals and updates.</p>
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="bg-slate-800 border-none rounded-xl px-4 py-2 text-sm w-full focus:ring-2 focus:ring-indigo-500"
                  />
                  <button className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
              <p>© 2026 GiftCardHub. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">Discord</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Cart Sidebar */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
              />
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h2 className="text-xl font-display font-bold flex items-center gap-2">
                    <ShoppingBag className="text-indigo-600" /> Your Cart
                  </h2>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="flex-grow overflow-y-auto p-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                      <ShoppingBag size={64} className="mb-4" />
                      <p className="text-lg font-medium">Your cart is empty</p>
                      <p className="text-sm">Add some gift cards to get started!</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {cart.map((item, i) => (
                        <div key={i} className="flex gap-4 items-center">
                          <div className={`w-20 h-14 rounded-xl bg-linear-to-br ${item.color} flex items-center justify-center text-white flex-shrink-0`}>
                            <CreditCard size={20} />
                          </div>
                          <div className="flex-grow">
                            <h4 className="font-bold text-sm leading-tight">{item.name}</h4>
                            <p className="text-indigo-600 font-bold text-sm mt-1">${item.price}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(i)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="p-6 bg-slate-50 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-slate-500 font-medium">Total Amount</span>
                      <span className="text-2xl font-display font-bold text-slate-900">${totalCartPrice}</span>
                    </div>
                    <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                      Checkout Now <ArrowRight size={20} />
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
                      <ShieldCheck size={12} /> Secure Checkout Powered by GiftCardHub
                    </p>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
