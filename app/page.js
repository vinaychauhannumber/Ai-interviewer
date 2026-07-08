"use client";

import React from 'react'
import Contect from './_components/Contect';
import Link from 'next/link';
import { motion } from 'framer-motion';

const page = () => {
  // Anim variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300">
        {/* Header Section */}
        <header className="sticky top-0 z-50 w-full py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-6">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent"
            >
              AI Mock Interview
            </motion.h1>
            <motion.nav 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-between mt-4 md:mt-0 space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0">
                <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors mx-2 md:mx-4">Features</a>
                <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors mx-2 md:mx-4">Testimonials</a>
                <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors mx-2 md:mx-4">Contact</a>
              </div>
            </motion.nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative overflow-hidden flex flex-col items-center justify-center text-center py-28 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white px-6 md:px-0">
          {/* Animated decorative glowing blur shapes in background */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-72 h-72 rounded-full bg-indigo-500 blur-3xl"
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-violet-600 blur-3xl"
          />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <motion.h2 
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-200 bg-clip-text text-transparent leading-tight"
            >
              Ace Your Next Interview
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-lg md:text-xl text-indigo-200/80 max-w-2xl font-light"
            >
              Practice with AI-powered mock interviews and get personalized feedback to land your dream job.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-white text-indigo-950 rounded-xl shadow-xl hover:shadow-indigo-500/20 hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Get Started Free
              </Link>
              <a
                href="#features"
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold border border-indigo-400/40 text-indigo-200 rounded-xl hover:bg-white/10 hover:border-white/40 active:scale-95 transition-all duration-200"
              >
                Learn More
              </a>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white px-6 md:px-0">
          <div className="container mx-auto max-w-6xl text-center">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
            >
              Platform Features
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto"
            >
              Our AI Mock Interview platform offers a range of powerful tools to help you succeed:
            </motion.p>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
            >
              <motion.div 
                variants={fadeInUp}
                whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-indigo-100 text-primary rounded-xl mb-6 mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">AI Mock Interviews</h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">Experience realistic interview scenarios custom-tailored to your tech stack and role description.</p>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-indigo-100 text-primary rounded-xl mb-6 mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Instant Feedback</h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">Get granular, real-time feedback with precise rating points and actionable suggestions for improvement.</p>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                whileHover={{ y: -8, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-indigo-100 text-primary rounded-xl mb-6 mx-auto">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Comprehensive Reports</h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">Track your preparation history and review details of past responses anytime with progress analytics.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-24 bg-slate-50 px-6 md:px-0 border-y border-slate-100">
          <div className="container mx-auto max-w-6xl text-center">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900"
            >
              What Our Users Say
            </motion.h2>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
            >
              <motion.div 
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-8 border border-slate-200/50 shadow-sm text-left flex flex-col justify-between"
              >
                <p className="text-slate-600 italic text-base leading-relaxed">
                  "The AI mock interviews were incredibly helpful. I felt much more confident going into my real interview and landed a React developer role."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-indigo-500 flex items-center justify-center text-white font-bold">AJ</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Alex Johnson</h4>
                    <p className="text-xs text-slate-400">Software Engineer</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-2xl p-8 border border-slate-200/50 shadow-sm text-left flex flex-col justify-between"
              >
                <p className="text-slate-600 italic text-base leading-relaxed">
                  "The feedback was incredibly spot on and detailed. It pinpointed specific areas where my explanations were weak and how to phrase them better."
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold">SW</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Sarah Williams</h4>
                    <p className="text-xs text-slate-400">Frontend Developer</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white px-6 md:px-0">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Contect />
          </motion.div>
        </section>
      </main>

      <footer className="py-12 bg-slate-950 text-slate-400 text-center border-t border-slate-900">
        <p className="text-sm">© 2026 AI Mock Interview. All rights reserved.</p>
      </footer>
    </>
  )
}

export default page