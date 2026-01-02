import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Sparkles, 
  Target, 
  Ruler, 
  Lightbulb,
  Monitor,
  Palette,
  Grid3x3,
  Users,
  Zap,
  MessageSquare,
  Brain,
  TrendingUp,
  Award
} from "lucide-react";
import pranceLogo from "../assets/prance-logo.svg";


export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Navigation */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrollY > 50 ? "rgba(255, 255, 255, 0.95)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(10px)" : "none",
          boxShadow: scrollY > 50 ? "0 2px 20px rgba(0, 0, 0, 0.05)" : "none"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative h-10">
              <div 
                className="h-10 bg-gradient-to-r from-[#C489E7] to-[#FF9200]"
                style={{
                  WebkitMaskImage: `url(${pranceLogo})`,
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'left center',
                  maskImage: `url(${pranceLogo})`,
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'left center',
                  width: 'auto',
                  aspectRatio: '5/1',
                  minWidth: '120px'
                }}
              />
            </div>
          </motion.div>
          <motion.button
            className="px-6 py-2.5 rounded-full border-2 border-[#C489E7] text-[#C489E7] hover:bg-gradient-to-r hover:from-[#C489E7] hover:to-[#FF9200] hover:text-white hover:border-transparent transition-all duration-300"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
          >
            Get in Touch
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{
              background: "linear-gradient(135deg, #C489E7 0%, #FF9200 100%)",
              top: "10%",
              left: "10%"
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{
              background: "linear-gradient(135deg, #FF9200 0%, #C489E7 100%)",
              bottom: "10%",
              right: "10%"
            }}
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="inline-block px-4 py-2 rounded-full border border-[#C489E7]/30 mb-6 bg-white/50 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent font-medium">
                ✦ Design Studio
              </span>
            </motion.div>
          </motion.div>

          <motion.h1
            className="flex justify-center mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full max-w-2xl h-32">
              <div 
                className="w-full h-full bg-gradient-to-r from-[#C489E7] to-[#FF9200]"
                style={{
                  WebkitMaskImage: `url(${pranceLogo})`,
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskImage: `url(${pranceLogo})`,
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center'
                }}
              />
            </div>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Design Studio for Brands That Want to Stand Out Online
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 text-sm md:text-base text-gray-500 mb-12 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C489E7]" />
              Modern
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FF9200]" />
              Minimal
            </span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C489E7]" />
              Functional
            </span>
          </motion.div>

          <motion.p
            className="text-base md:text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            PRANCE is a digital design studio focused on crafting clean, high-impact UI/UX 
            and websites that don't just look good — they perform with purpose.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <motion.button
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-[#C489E7] to-[#FF9200] text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
            >
              Start a Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              className="px-8 py-4 rounded-full border-2 border-gray-300 text-gray-700 hover:border-[#C489E7] hover:text-[#C489E7] transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              View Work
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-gradient-to-b from-[#C489E7] to-[#FF9200]"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-6">
              About <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">PRANCE</span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                PRANCE is built on the belief that great design is intentional, clear, and functional.
              </p>
              <p>
                We help brands create meaningful digital experiences through minimal design, strategic 
                thinking, and refined aesthetics. Every decision is driven by usability, clarity, and brand impact.
              </p>
              <motion.p 
                className="text-2xl font-['Satoshi',sans-serif] pt-6"
                whileHover={{ scale: 1.02 }}
              >
                We don't design for decoration.<br />
                <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent font-bold">
                  We design to solve problems.
                </span>
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-4">
              Our Design <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">Philosophy</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Target,
                title: "Clarity First",
                description: "Clear layouts, strong hierarchy, and intuitive flow."
              },
              {
                icon: Lightbulb,
                title: "Function Over Decoration",
                description: "Visuals exist to support usability — never to distract."
              },
              {
                icon: Ruler,
                title: "Detail-Driven Craft",
                description: "Spacing, typography, interactions — precision matters."
              },
              {
                icon: Brain,
                title: "Problem-Solving Design",
                description: "Design rooted in user behavior and real business goals."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={containerVariants}
                className="group p-8 rounded-3xl bg-white border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C489E7]/0 to-[#FF9200]/0 group-hover:from-[#C489E7]/5 group-hover:to-[#FF9200]/5 transition-all duration-300 rounded-3xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C489E7] to-[#FF9200] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-['Satoshi',sans-serif] font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-4">
              What We <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">Do</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Monitor,
                title: "UI/UX Design",
                description: "User-focused interfaces that feel natural, intuitive, and efficient."
              },
              {
                icon: Palette,
                title: "Website Design",
                description: "Minimal, modern websites that balance aesthetics and performance."
              },
              {
                icon: Sparkles,
                title: "Visual & Brand Design",
                description: "Clean, premium visuals aligned with brand identity."
              },
              {
                icon: Grid3x3,
                title: "Design Systems",
                description: "Scalable systems for consistency and long-term growth."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={containerVariants}
                className="group p-8 rounded-3xl bg-white border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                whileHover={{ y: -5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C489E7]/0 to-[#FF9200]/0 group-hover:from-[#C489E7]/5 group-hover:to-[#FF9200]/5 transition-all duration-300 rounded-3xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#C489E7] to-[#FF9200] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-['Satoshi',sans-serif] font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-8">
              Who We Work <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">With</span>
            </h2>
            <p className="text-xl text-gray-700 mb-12">PRANCE collaborates with:</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              "Startup founders",
              "Small & medium businesses",
              "Personal brands",
              "E-commerce & service-based companies"
            ].map((client, index) => (
              <motion.div
                key={index}
                variants={containerVariants}
                className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-[#C489E7] transition-all duration-300"
                whileHover={{ x: 5 }}
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#C489E7] to-[#FF9200]" />
                <span className="text-lg text-gray-700">{client}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center"
          >
            <p className="text-xl text-gray-700">
              If you value <span className="font-bold text-[#C489E7]">speed</span>, <span className="font-bold text-[#FF9200]">clarity</span>, 
              and <span className="font-bold bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">premium execution</span>, we're a great match.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why PRANCE */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-4">
              Why <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">PRANCE</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              { icon: Zap, text: "Fast turnaround with attention to detail" },
              { icon: Sparkles, text: "Minimal yet impactful design approach" },
              { icon: MessageSquare, text: "Direct designer-to-client communication" },
              { icon: Brain, text: "Strong understanding of user psychology" },
              { icon: TrendingUp, text: "Modern design trends with timeless execution" }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={containerVariants}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-gray-200 hover:border-[#C489E7] hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -3 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C489E7] to-[#FF9200] flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-gray-700">{item.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-4">
              Our <span className="bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent">Process</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              { number: "01", title: "Understand", description: "Brand goals, users, and challenges" },
              { number: "02", title: "Design", description: "Strategic, minimal, user-first solutions" },
              { number: "03", title: "Refine", description: "Iterative feedback and polish" },
              { number: "04", title: "Deliver", description: "High-quality, ready-to-launch design" }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={containerVariants}
                className="relative"
              >
                <div className="text-center">
                  <div className="text-6xl font-['Satoshi',sans-serif] font-bold bg-gradient-to-r from-[#C489E7] to-[#FF9200] bg-clip-text text-transparent mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-['Satoshi',sans-serif] font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#C489E7] to-[#FF9200]" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-[#C489E7] to-[#FF9200] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }} />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <h2 className="text-5xl md:text-6xl font-['Satoshi',sans-serif] font-bold mb-6 text-white">
              Let's Build Something Meaningful
            </h2>
            <p className="text-xl text-white/90 mb-12 leading-relaxed">
              If you're ready to elevate your digital presence with clean, functional design — let's talk.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                className="px-8 py-4 rounded-full bg-white text-[#C489E7] shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
                <Award className="w-5 h-5" />
              </motion.button>
              <motion.button
                className="px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#FF9200] transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact PRANCE
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="relative h-12 w-48">
              <div 
                className="w-full h-full bg-gradient-to-r from-[#C489E7] to-[#FF9200]"
                style={{
                  WebkitMaskImage: `url(${pranceLogo})`,
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskImage: `url(${pranceLogo})`,
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center'
                }}
              />
            </div>
          </div>
          <p className="text-gray-400 mb-6">Design Studio for Brands That Want to Stand Out Online</p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <span>Modern</span>
            <span>•</span>
            <span>Minimal</span>
            <span>•</span>
            <span>Functional</span>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
            © 2026 PRANCE. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}