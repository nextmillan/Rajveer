import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  MapPin, 
  ArrowRight,
  Menu,
  X,
  Play,
  CheckCircle2
} from "lucide-react";

// Asset Imports
import heroBg from "@assets/generated_images/dark_moody_dance_studio_hero_background.png";
import serviceMarriage from "@assets/generated_images/indian_wedding_dance_performance_group.png";
import serviceSchool from "@assets/generated_images/school_children_dance_performance.png";
import serviceWedding from "@assets/generated_images/wedding_couple_dance_choreography.png";
import serviceHome from "@assets/generated_images/dance_teacher_teaching_at_home.png";
import serviceShoot from "@assets/generated_images/video_shooting_of_dance_reel.png";
import serviceFitness from "@assets/generated_images/high_intensity_fitness_workout_class.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-600/30 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter text-white flex items-center gap-2">
            RAJVEER
            <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
          </div>
          
          <div className="hidden md:flex gap-10 text-sm font-medium text-neutral-400">
            {['Services', 'Courses', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())} 
                className="hover:text-white transition-colors duration-300 uppercase tracking-widest text-xs"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button 
              onClick={() => window.open('tel:8434459453')}
              className="group relative px-6 py-2.5 rounded-full bg-white text-black font-bold text-sm overflow-hidden transition-all hover:bg-neutral-200"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Trial <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-[#050505] border-b border-white/5 absolute w-full px-6 py-8 flex flex-col gap-6 shadow-2xl">
            {['Services', 'Courses', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())} 
                className="text-2xl font-bold text-left text-neutral-400 hover:text-white"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Dance Studio Background" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-transparent to-[#050505]/90"></div>
        </div>

        <div className="container relative z-10 px-6 pt-20">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-5xl mx-auto text-center"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium tracking-wider text-neutral-300 uppercase">Admissions Open 2025</span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] mb-8"
            >
              MOVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-600">WITH</span><br />
              CONFIDENCE
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-neutral-400 font-medium tracking-wide mb-12 max-w-2xl mx-auto"
            >
              Bihar's premier academy for professional choreography, fitness training, and artistic development.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button 
                onClick={() => window.open('tel:8434459453')}
                className="w-full sm:w-auto px-10 py-5 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(220,38,38,0.5)] hover:shadow-[0_0_60px_-10px_rgba(220,38,38,0.7)] hover:scale-105 flex items-center justify-center gap-3"
              >
                <Phone size={20} /> Call Now
              </button>
              <button 
                onClick={() => scrollTo('contact')}
                className="w-full sm:w-auto px-10 py-5 bg-transparent border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm flex items-center justify-center gap-3"
              >
                Free Trial Class
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Strip */}
      <section className="py-20 bg-neutral-900/30 border-y border-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-white">500+</h3>
              <p className="text-sm text-neutral-500 uppercase tracking-wider">Students Trained</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-white">10+ Years</h3>
              <p className="text-sm text-neutral-500 uppercase tracking-wider">Experience</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-white">100%</h3>
              <p className="text-sm text-neutral-500 uppercase tracking-wider">Results Guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-neutral-400 max-w-md">Professional training and services tailored to your needs.</p>
            </div>
            <div className="h-px bg-white/10 flex-grow ml-8 hidden md:block"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Marriage Functions", img: serviceMarriage, tag: "Performance" },
              { title: "School Events", img: serviceSchool, tag: "Choreography" },
              { title: "Wedding Choreography", img: serviceWedding, tag: "Couples" },
              { title: "Home Dance Training", img: serviceHome, tag: "Personal" },
              { title: "Shooting & Editing", img: serviceShoot, tag: "Production" },
              { title: "Fitness & Fat Loss", img: serviceFitness, tag: "Health" }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer bg-neutral-900 border border-white/5"
              >
                <img 
                  src={service.img} 
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                
                <div className="absolute top-6 right-6">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider border border-white/10">
                    {service.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">
                    {service.title}
                  </h3>
                  <div className="h-1 w-12 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & Fees */}
      <section id="courses" className="py-32 px-6 bg-[#080808]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <span className="text-red-500 font-bold tracking-widest uppercase text-sm mb-4 block">Pricing Plans</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Choose Your Path</h2>
            <p className="text-neutral-400">Transparent pricing. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Basic */}
            <div className="p-10 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col relative group">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Basic</h3>
                <p className="text-neutral-500">Bhojpuri & Bollywood</p>
              </div>
              
              <div className="space-y-6 mb-8 flex-grow">
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-neutral-300">1 Month</span>
                  <span className="text-xl font-bold text-white">₹500</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className="text-neutral-300">3 Months</span>
                  <span className="text-xl font-bold text-red-400">₹1200</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 text-sm text-neutral-400">
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Weekend batches available</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Certificate on completion</li>
              </ul>
            </div>

            {/* Hip Hop - Featured */}
            <div className="p-10 rounded-3xl bg-neutral-900 border border-red-500/30 hover:border-red-500 transition-all duration-300 flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-red-900/10">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
              <div className="absolute top-6 right-6">
                <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">Most Popular</span>
              </div>
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Hip Hop</h3>
                <p className="text-neutral-400">Advanced Freestyle</p>
              </div>
              
              <div className="mb-8 p-6 bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl text-center text-white shadow-lg">
                <span className="text-sm opacity-90 uppercase tracking-wide block mb-1">Monthly Fee</span>
                <span className="text-4xl font-black">₹1000</span>
              </div>

              <ul className="space-y-4 mb-8 text-sm text-neutral-300">
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Professional Training</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Video Shoots Included</li>
                <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div> Battle Prep</li>
              </ul>
            </div>

            {/* Ladies Special */}
            <div className="p-10 rounded-3xl bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] border border-white/5 hover:border-pink-500/30 transition-all duration-300 flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">Ladies Special</h3>
                <p className="text-neutral-500">Girls & Women Only</p>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="p-4 rounded-xl bg-pink-500/5 border border-pink-500/10 text-pink-200 text-sm font-medium">
                  Safe & Comfortable Environment
                </div>
                <div className="p-4 rounded-xl bg-pink-500/5 border border-pink-500/10 text-pink-200 text-sm font-medium">
                  Flexible Morning/Evening Batches
                </div>
              </div>

              <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white hover:text-black font-bold transition-all text-sm uppercase tracking-wide">
                Inquire Price
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Admission Banner */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-red-600">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute -left-20 -bottom-40 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute -right-20 -top-40 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter drop-shadow-xl">
              ADMISSION FREE
            </h2>
            <p className="text-xl text-white/90 font-medium mb-10 max-w-xl mx-auto">
              Start your journey today. Limited seats available for the upcoming batch.
            </p>
            <button 
              onClick={() => scrollTo('contact')}
              className="px-12 py-5 bg-black text-white font-bold text-lg rounded-full hover:scale-105 hover:bg-neutral-900 transition-all shadow-2xl"
            >
              Secure Your Spot
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-[#0a0a0a] rounded-[2.5rem] p-8 md:p-16 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
              <div className="space-y-10">
                <div>
                  <h3 className="text-3xl font-bold mb-6">Visit Us</h3>
                  <div className="flex items-start gap-4 text-neutral-400">
                    <MapPin className="mt-1 text-red-500 shrink-0" />
                    <p className="leading-relaxed">
                      Gaurakshani V-Mart Near Shiv Temple<br />
                      (La Pino’z Pizza), Sasaram<br />
                      Bihar 821115
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold mb-6">Contact</h3>
                  <div className="flex items-start gap-4 text-neutral-400">
                    <Phone className="mt-1 text-red-500 shrink-0" />
                    <div>
                      <a href="tel:8434459453" className="text-2xl font-bold text-white hover:text-red-500 transition-colors block mb-1">
                        8434459453
                      </a>
                      <span className="text-sm">Mon-Sat, 9AM - 8PM</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <div className="p-8 rounded-3xl bg-neutral-900 border border-white/5 text-center">
                  <h4 className="font-bold text-white mb-2">Ready to dance?</h4>
                  <p className="text-sm text-neutral-500 mb-6">Call us directly to book your slot.</p>
                  <a 
                    href="tel:8434459453"
                    className="w-full block py-4 bg-white text-black font-bold rounded-xl hover:bg-neutral-200 transition-colors"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-tight text-white">
            RAJVEER<span className="text-red-600">.</span>
          </div>
          <p className="text-neutral-600 text-sm">&copy; {new Date().getFullYear()} Rajveer Dance Fitness. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
