import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Video, 
  MessageSquare, 
  Shield, 
  Globe, 
  ArrowRight, 
  ChevronRight, 
  Menu, 
  X,
  Play,
  Check,
  Send,
  Loader2,
  Sparkles,
  Bot
} from 'lucide-react';

// --- Utility Components ---

const GlowingButton = ({ children, className = "", variant = "primary", ...props }: any) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 group relative overflow-hidden";
  const variants: any = {
    primary: "bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]",
    outline: "bg-transparent text-white border border-white/20 hover:bg-white/10 hover:border-white/40",
    neon: "bg-neon-blue text-black font-bold hover:shadow-[0_0_25px_rgba(0,242,255,0.6)] hover:scale-105"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionTitle = ({ title, subtitle, centered = true }: any) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight"
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-white/60 text-lg max-w-2xl mx-auto"
    >
      {subtitle}
    </motion.p>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass-dark' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-lg flex items-center justify-center">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">ZAHEER AI</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Demo', 'Pricing', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-white transition-colors text-sm font-medium">
              {item}
            </a>
          ))}
          <GlowingButton variant="outline" className="px-6 py-2 text-sm">Sign In</GlowingButton>
          <GlowingButton variant="primary" className="px-6 py-2 text-sm">Join Beta</GlowingButton>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass-dark py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            {['Features', 'Demo', 'Pricing', 'About'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-xl font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <hr className="border-white/10" />
            <div className="flex flex-col gap-4">
              <GlowingButton variant="outline">Sign In</GlowingButton>
              <GlowingButton variant="primary">Join Beta</GlowingButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-height-[100vh] pt-32 pb-20 overflow-hidden bg-grid-white">
      {/* Animated background blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-xs font-bold tracking-widest uppercase mb-6">
            <Sparkles size={14} /> Intelligence Transformed
          </span>
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight">
            Welcome to <br />
            <span className="bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent italic pr-2">Zaheer AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
            Next-generation AI tools for creativity and productivity. 
            Bring your wildest ideas to life with our state-of-the-art neural networks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <GlowingButton variant="primary">
              Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </GlowingButton>
            <GlowingButton variant="outline">
              <Play size={20} className="fill-white" /> Watch Demo
            </GlowingButton>
          </div>
        </motion.div>

        {/* Visual Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-20 relative px-4"
        >
          <div className="glass rounded-2xl overflow-hidden shadow-2xl border-white/5 max-w-5xl mx-auto aspect-video relative group">
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
              alt="AI Interface" 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black">
                  <Play size={32} className="ml-1 fill-black" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "AI Text Generation",
      description: "Write anything from code to poetry with unmatched nuance and context awareness.",
      icon: <MessageSquare className="text-neon-blue" />,
      color: "blue"
    },
    {
      title: "Video Creation",
      description: "Transform text prompts into high-fidelity cinematic video footage in seconds.",
      icon: <Video className="text-neon-purple" />,
      color: "purple"
    },
    {
      title: "Smart Automation",
      description: "Automate complex workflows with autonomous agents that learn your routines.",
      icon: <Cpu className="text-neon-cyan" />,
      color: "cyan"
    },
    {
      title: "Enterprise Security",
      description: "Military-grade encryption for all your data, ensuring total privacy and control.",
      icon: <Shield className="text-white" />,
      color: "white"
    }
  ];

  return (
    <section id="features" className="py-32 bg-black relative">
       <div className="container mx-auto px-6">
        <SectionTitle 
          title="Limitless Potential" 
          subtitle="Our suite of AI models is designed to handle the most demanding creative and computational tasks." 
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-2xl hover:border-white/20 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-4">{f.title}</h3>
              <p className="text-white/60 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const DemoChat = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', content: "Hello! I'm Zaheer AI. How can I assist your creative process today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.reply || data.error }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Interactive Intelligence" 
          subtitle="Try our language model right here. Experience the speed and accuracy of Zaheer AI." 
        />

        <div className="max-w-4xl mx-auto glass-dark rounded-3xl overflow-hidden border-white/5 shadow-2xl flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="font-display font-medium">Zaheer-1.5p-Flash</span>
            </div>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 cursor-not-allowed">
                <Globe size={16} />
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
            {messages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-neon-blue text-black' : 'bg-white/5 border border-white/10 text-white'}`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                  <Loader2 className="animate-spin text-neon-blue" size={20} />
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/5 bg-white/5">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Zaheer anything..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 pr-16 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 aspect-square rounded-lg bg-white text-black flex items-center justify-center hover:bg-neon-blue transition-colors disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    {
      name: "Starter",
      price: "0",
      features: ["1,000 requests/mo", "Basic AI models", "Community support", "Standard speed"],
      cta: "Start for Free",
      popular: false
    },
    {
      name: "Pro",
      price: "29",
      features: ["Unlimited requests", "Advanced Pro models", "24/7 Priority support", "3x faster generation", "Custom API access"],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Elite",
      price: "199",
      features: ["Fine-tuning & training", "Direct developer access", "Highest priority speed", "Custom SLA & Security", "On-premise option"],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Simple Pricing" 
          subtitle="Choose the level of intelligence that fits your needs. Scale as you grow." 
        />

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass p-8 rounded-3xl relative flex flex-col ${t.popular ? 'border-neon-blue/50 ring-1 ring-neon-blue/20' : ''}`}
            >
              {t.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-blue text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-display font-bold mb-2">{t.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold font-display">${t.price}</span>
                <span className="text-white/40 text-sm">/month</span>
              </div>
              <ul className="space-y-4 mb-12 flex-1">
                {t.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-3 text-white/70 text-sm">
                    <Check size={16} className="text-neon-blue shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <GlowingButton variant={t.popular ? 'primary' : 'outline'} className="w-full">
                {t.cta}
              </GlowingButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 bg-black border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-neon-blue rounded flex items-center justify-center">
              <Zap size={16} className="text-black fill-black" />
            </div>
            <span className="text-xl font-display font-bold tracking-tighter">ZAHEER AI</span>
          </div>
          <p className="text-white/40 max-w-sm mb-8 leading-relaxed">
            Building the infrastructure for the next generation of creative expression. 
            Join thousands of developers and artists using Zaheer AI.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'GitHub', 'Discord', 'LinkedIn'].map(s => (
              <a key={s} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="sr-only">{s}</span>
                <Globe size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Solutions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-white/50 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 text-center text-white/20 text-xs">
        © 2026 Zaheer AI Inc. All rights reserved. Built with precision and intelligence.
      </div>
    </div>
  </footer>
);

export default function App() {
  const [showChatPopup, setShowChatPopup] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <DemoChat />
        <Pricing />
      </main>

      <Footer />

      {/* Floating AI Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            const demoSection = document.getElementById('demo');
            demoSection?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-16 h-16 rounded-full bg-neon-blue text-black shadow-[0_0_30px_rgba(0,242,255,0.4)] flex items-center justify-center group relative cursor-pointer"
        >
          <Bot size={32} />
          <span className="absolute right-full mr-4 px-3 py-1 rounded bg-white text-black text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Try Zaheer AI
          </span>
        </motion.button>
      </div>

      {/* Custom Mouse Glow (Desktop only) */}
      <div className="hidden lg:block">
        <MouseGlow />
      </div>
    </div>
  );
}

const MouseGlow = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(0, 242, 255, 0.05), transparent 80%)`
      }}
    />
  );
}
