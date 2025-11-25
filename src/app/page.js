'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowRight, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Clock,
  Shield,
  Zap,
  BarChart3,
  Building2,
  Hammer,
  Sparkles,
  Briefcase,
  Target,
  Award
} from 'lucide-react';
import { 
  ConstructionIllustration, 
  DashboardIllustration, 
  TeamIllustration,
  SecurityIllustration,
  AnalyticsIllustration 
} from '@/components/Illustrations';

export default function Home() {
  const features = [
    {
      icon: Building2,
      title: 'Project Management',
      description: 'Comprehensive project tracking with real-time updates, milestones, and intelligent progress monitoring',
      color: 'from-primary-500 to-primary-700',
      illustration: DashboardIllustration
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless team coordination with role-based access, task assignments, and real-time communication',
      color: 'from-secondary-500 to-secondary-700',
      illustration: TeamIllustration
    },
    {
      icon: BarChart3,
      title: 'Budget Control',
      description: 'Advanced financial tracking with expense management, budget analytics, and forecasting',
      color: 'from-accent-500 to-accent-700',
      illustration: AnalyticsIllustration
    },
    {
      icon: Hammer,
      title: 'Resource Management',
      description: 'Efficient allocation and tracking of materials, equipment, machinery, and workforce',
      color: 'from-primary-500 to-secondary-500',
      illustration: ConstructionIllustration
    },
    {
      icon: Clock,
      title: 'Time Tracking',
      description: 'Accurate time logs, automated timesheet generation, and productivity insights',
      color: 'from-accent-400 to-primary-600',
      illustration: null
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Enterprise-grade security with full audit trails, data encryption, and compliance tools',
      color: 'from-success-500 to-success-700',
      illustration: SecurityIllustration
    }
  ];

  const stats = [
    { value: '500+', label: 'Projects Completed', icon: Briefcase },
    { value: '98%', label: 'Client Satisfaction', icon: Award },
    { value: '50K+', label: 'Tasks Managed', icon: Target },
    { value: '24/7', label: 'Support Available', icon: Sparkles }
  ];

  const benefits = [
    'Reduce project delays by 45%',
    'Improve team productivity by 60%',
    'Cut operational costs by 30%',
    'Enhance client satisfaction scores',
    'Real-time project visibility',
    'Automated reporting & analytics'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950">
      {/* Deepin OS Grid Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(115,239,221,0.15)_1px,transparent_0)] [background-size:20px_20px] dark:bg-[radial-gradient(circle_at_1px_1px,rgba(116,0,184,0.2)_1px,transparent_0)] pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-purple-400 via-blue-400 to-cyan-400 dark:from-purple-600 dark:via-blue-600 dark:to-cyan-500 rounded-full opacity-20 dark:opacity-30 blur-[120px] shadow-[0_0_200px_rgba(116,0,184,0.3)]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            className="absolute top-60 -left-40 w-[500px] h-[500px] bg-gradient-radial from-pink-500 via-purple-600 to-blue-700 dark:from-pink-600 dark:via-purple-700 dark:to-blue-800 rounded-full opacity-15 dark:opacity-25 blur-[150px] shadow-[0_0_300px_rgba(245,37,133,0.2)]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.25, 0.45, 0.25]
            }}
            transition={{ duration: 12, repeat: Infinity, delay: 2, ease: "easeInOut" }}
            className="absolute bottom-20 right-1/3 w-80 h-80 bg-gradient-conic from-cyan-400 via-blue-500 to-purple-600 dark:from-cyan-500 dark:via-blue-600 dark:to-purple-700 rounded-full opacity-15 dark:opacity-20 blur-[100px] shadow-[0_0_250px_rgba(72,191,227,0.25)]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
          {/* Navigation */}
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center mb-20"
          >
            <div className="flex items-center space-x-3">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-glow-primary"
              >
                <Building2 className="w-8 h-8 text-secondary-100" strokeWidth={2.5} />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold gradient-text">CONSTY</h1>
                <p className="text-xs text-primary-300 dark:text-secondary-700">by Xhenvolt Uganda</p>
              </div>
            </div>
            <Link 
              href="/dashboard"
              className="group px-6 py-3 glass rounded-xl hover:shadow-elevation-lg transition-all duration-elegant border border-primary-200 dark:border-dark-300 font-semibold text-primary-600 dark:text-dark-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-dark-200"
            >
              <span className="flex items-center gap-2">
                Dashboard
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.nav>

          {/* Hero Content */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 dark:bg-slate-800/40 backdrop-blur-lg rounded-full mb-12 border border-white/30 dark:border-slate-600/30 shadow-[0_8px_25px_rgba(0,0,0,0.1)] hover:bg-white/30 dark:hover:bg-slate-700/50 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 animate-pulse" />
                <span className="text-sm font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Future of Construction Management
                </span>
              </motion.div>

              <h1 className="text-6xl lg:text-8xl xl:text-9xl font-bold leading-[0.9] tracking-tight mb-8">
                <span className="block bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
                  Build Smarter.
                </span>
                <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 dark:from-pink-400 dark:via-purple-400 dark:to-blue-400 bg-clip-text text-transparent mt-4">
                  Deliver Faster.
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-slate-700/80 dark:text-slate-300/90 leading-relaxed font-medium mb-12">
                The most elegant construction management platform designed for modern teams. 
                Streamline projects, empower teams, control budgets—all in one beautiful interface.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 mb-16">
                <Link 
                  href="/dashboard"
                  className="group px-12 py-6 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 hover:from-purple-700 hover:via-blue-700 hover:to-cyan-600 text-white rounded-3xl font-bold text-lg shadow-[0_20px_50px_rgba(116,0,184,0.3)] hover:shadow-[0_25px_60px_rgba(116,0,184,0.4)] hover:scale-[1.02] transition-all duration-300 ease-out flex items-center justify-center backdrop-blur-sm"
                >
                  Get Started Free
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
                <button className="px-12 py-6 bg-white/20 dark:bg-slate-800/40 backdrop-blur-lg rounded-3xl font-bold text-lg border border-white/30 dark:border-slate-600/30 text-slate-700 dark:text-slate-200 hover:bg-white/30 dark:hover:bg-slate-700/50 hover:border-white/50 dark:hover:border-slate-500/50 hover:scale-[1.02] shadow-[0_15px_35px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.15)] transition-all duration-300 ease-out">
                  Watch Demo
                </button>
              </div>

              {/* Benefits List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.5, ease: "easeOut" }}
                    className="flex items-center gap-4 p-4 bg-white/10 dark:bg-slate-800/20 backdrop-blur-md rounded-2xl border border-white/20 dark:border-slate-600/20 hover:bg-white/20 dark:hover:bg-slate-700/30 transition-all duration-300"
                  >
                    <CheckCircle className="w-6 h-6 text-emerald-500 dark:text-emerald-400 flex-shrink-0 drop-shadow-sm" />
                    <span className="text-base font-medium text-slate-700 dark:text-slate-200">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative lg:w-1/2"
            >
              <div className="relative bg-white/10 dark:bg-slate-800/20 backdrop-blur-xl rounded-[2.5rem] p-12 shadow-[0_25px_80px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.3)] border border-white/30 dark:border-slate-600/30 hover:bg-white/15 dark:hover:bg-slate-700/25 hover:shadow-[0_35px_100px_rgba(116,0,184,0.2)] transition-all duration-500 ease-out">
                <ConstructionIllustration className="w-full h-auto" />
                
                {/* Floating Stats Cards */}
                <motion.div
                  animate={{ y: [-12, 12, -12] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-8 -right-8 bg-white/20 dark:bg-slate-700/40 backdrop-blur-xl rounded-3xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.15)] border border-white/40 dark:border-slate-500/30 hover:bg-white/30 dark:hover:bg-slate-600/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-[0_10px_25px_rgba(6,182,212,0.3)]">
                      <TrendingUp className="w-8 h-8 text-white drop-shadow-sm" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Efficiency</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent">+60%</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [12, -12, 12] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-8 -left-8 bg-white/20 dark:bg-slate-700/40 backdrop-blur-xl rounded-3xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.15)] border border-white/40 dark:border-slate-500/30 hover:bg-white/30 dark:hover:bg-slate-600/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center shadow-[0_10px_25px_rgba(168,85,247,0.3)]">
                      <Zap className="w-8 h-8 text-white drop-shadow-sm" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Time Saved</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">45%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-32"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.6, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="text-center p-10 bg-white/10 dark:bg-slate-800/20 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-slate-600/20 hover:bg-white/20 dark:hover:bg-slate-700/30 shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_70px_rgba(116,0,184,0.15)] transition-all duration-300 ease-out"
                >
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-[0_15px_35px_rgba(116,0,184,0.25)]">
                    <Icon className="w-10 h-10 text-white drop-shadow-sm" />
                  </div>
                  <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-3">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 font-semibold text-lg">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-40 bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 dark:from-slate-900 dark:via-blue-950/50 dark:to-purple-950/30">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-24"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/30 dark:bg-slate-800/40 backdrop-blur-lg rounded-full text-sm font-bold mb-8 border border-white/40 dark:border-slate-600/30 shadow-[0_8px_25px_rgba(0,0,0,0.1)] hover:bg-white/40 dark:hover:bg-slate-700/50 transition-all duration-300"
            >
              <span className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full animate-pulse" />
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </motion.span>
            <h2 className="text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.9] mb-8">
              <span className="bg-gradient-to-r from-slate-800 via-purple-700 to-blue-600 dark:from-slate-200 dark:via-purple-300 dark:to-blue-400 bg-clip-text text-transparent">
                Everything You Need
              </span>
              <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 dark:from-purple-400 dark:via-pink-400 dark:to-cyan-400 bg-clip-text text-transparent mt-4">
                In One Platform
              </span>
            </h2>
            <p className="text-xl lg:text-2xl text-slate-600/80 dark:text-slate-300/90 max-w-4xl mx-auto leading-relaxed font-medium">
              Built for construction professionals who demand excellence, precision, and beauty in their tools
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const Illustration = feature.illustration;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.7, ease: "easeOut" }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group relative"
                >
                  <div className="relative h-full p-10 bg-white/20 dark:bg-slate-800/30 backdrop-blur-xl rounded-[2rem] border border-white/30 dark:border-slate-600/30 hover:bg-white/30 dark:hover:bg-slate-700/40 hover:border-white/50 dark:hover:border-slate-500/50 shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_80px_rgba(116,0,184,0.15)] transition-all duration-500 ease-out overflow-hidden">
                    {/* Background Gradient on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon */}
                    <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center mb-8 group-hover:scale-110 shadow-[0_15px_35px_rgba(116,0,184,0.25)] transition-all duration-300">
                      <Icon className="w-10 h-10 text-white drop-shadow-sm" strokeWidth={2.5} />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-200 dark:to-slate-400 bg-clip-text text-transparent mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600/80 dark:text-slate-300/90 leading-relaxed text-lg mb-8">
                      {feature.description}
                    </p>

                    {/* Illustration (if available) */}
                    {Illustration && (
                      <div className="mt-8 opacity-70 group-hover:opacity-100 transition-all duration-300">
                        <Illustration className="w-full h-36" />
                      </div>
                    )}

                    {/* Learn More Link */}
                    <div className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent font-bold mt-6 group-hover:gap-4 transition-all duration-300">
                      <span>Learn More</span>
                      <ArrowRight className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why CONSTY Section */}
      <section className="relative py-40 bg-gradient-to-br from-purple-50 via-blue-50/50 to-cyan-50/30 dark:from-purple-950/30 dark:via-blue-950/50 dark:to-slate-950">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="order-2 lg:order-1"
            >
              <div className="bg-white/15 dark:bg-slate-800/25 backdrop-blur-xl rounded-[2.5rem] p-12 border border-white/30 dark:border-slate-600/30 shadow-[0_25px_80px_rgba(0,0,0,0.1)] hover:bg-white/20 dark:hover:bg-slate-700/30 hover:shadow-[0_35_100px_rgba(116,0,184,0.15)] transition-all duration-500">
                <DashboardIllustration className="w-full h-auto" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-blue-900/30 text-primary-900 dark:text-blue-300 rounded-full text-sm font-semibold mb-6 border border-primary-300 dark:border-blue-700 shadow-sm">
                Why CONSTY
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-gray-100 mb-6 leading-tight">
                Built by Construction Experts
                <span className="block gradient-text mt-2">For Construction Teams</span>
              </h2>
              <p className="text-lg text-neutral-600 dark:text-gray-300 mb-8 leading-relaxed">
                We understand the complexities of construction management because we've lived them. 
                CONSTY is designed from the ground up to solve real construction challenges with elegant, 
                intuitive solutions.
              </p>

              <div className="space-y-6">
                {[
                  { title: 'Intelligent Automation', desc: 'AI-powered insights and automated workflows save hours daily' },
                  { title: 'Real-Time Collaboration', desc: 'Keep everyone in sync with instant updates and notifications' },
                  { title: 'Data-Driven Decisions', desc: 'Powerful analytics turn project data into actionable insights' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-cyber flex-shrink-0 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-secondary-100" />
                    </div>
                    <div>
                      <h3 className="font-bold text-neutral-900 dark:text-gray-100 mb-1">{item.title}</h3>
                      <p className="text-neutral-600 dark:text-gray-300">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden bg-gradient-premium">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-20" />
        <motion.div 
          animate={{ 
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-hot opacity-30"
          style={{ backgroundSize: '200% 200%' }}
        />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-glow-hot"
            >
              <Sparkles className="w-10 h-10 text-blue drop-shadow-lg" />
            </motion.div>

            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your
              <span className="block mt-2">Construction Projects?</span>
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of construction professionals who trust CONSTY to deliver projects 
              faster, smarter, and more profitably.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/dashboard"
                className="group inline-flex items-center justify-center px-10 py-5 bg-white text-accent-700 rounded-2xl font-bold shadow-elevation-xl hover:shadow-glow-accent hover:scale-105 transition-all duration-elegant"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="inline-flex items-center justify-center px-10 py-5 bg-white/20 backdrop-blur-md text-white rounded-2xl font-bold border-2 border-white/40 hover:bg-white/25 hover:border-white/60 hover:shadow-glow-primary transition-all duration-elegant">
                Schedule Demo
              </button>
            </div>

            <p className="mt-8 text-white/80 text-sm">
              ✨ No credit card required • 14-day free trial • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-primary-700 dark:bg-gray-950 text-primary-100 dark:text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-cyber rounded-xl flex items-center justify-center shadow-glow-primary">
                  <Building2 className="w-6 h-6 text-secondary-100" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-100 dark:text-gray-100">CONSTY</h3>
                  <p className="text-xs text-primary-200 dark:text-gray-400">by Xhenvolt Uganda</p>
                </div>
              </div>
              <p className="text-primary-200 dark:text-gray-300 mb-6 max-w-md">
                The future of construction management. Built with precision, designed for excellence.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-secondary-100 dark:text-gray-200 mb-4">Product</h4>
              <ul className="space-y-2 text-primary-200 dark:text-gray-400">
                <li><Link href="/dashboard" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Features</Link></li>
                <li><Link href="/dashboard" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Pricing</Link></li>
                <li><Link href="/dashboard" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Security</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-secondary-100 dark:text-gray-200 mb-4">Company</h4>
              <ul className="space-y-2 text-primary-200 dark:text-gray-400">
                <li><Link href="#" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Support</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-600 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-200 dark:text-gray-400 text-sm">
              &copy; 2025 CONSTY by Xhenvolt Uganda. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-primary-200 dark:text-gray-400">
              <Link href="#" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-secondary-300 dark:hover:text-gray-200 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
