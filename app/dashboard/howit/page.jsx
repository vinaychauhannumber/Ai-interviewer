"use client";

import Head from "next/head";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const HowItWorks = () => {
  return (
    <>
      <main className="p-6 md:p-12 mt-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent"
        >
          How It Works
        </motion.h1>
        
        <section className="space-y-6">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-slate-200 dark:border-slate-800 py-2">
              <AccordionTrigger className="hover:no-underline">
                <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 text-left hover:text-primary dark:hover:text-primary transition-colors">
                  Step 1: Prepare for the Interview
                </h2>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                  Get ready by selecting the type of interview and providing
                  some details about the job position, job description, and years of experience.
                </p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" className="border-b border-slate-200 dark:border-slate-800 py-2">
              <AccordionTrigger className="hover:no-underline">
                <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 text-left hover:text-primary dark:hover:text-primary transition-colors">
                  Step 2: Start the AI Interview
                </h2>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                  Our AI will ask you a series of questions based on your background and evaluate your
                  verbal/text responses in real-time.
                </p>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" className="border-b border-slate-200 dark:border-slate-800 py-2">
              <AccordionTrigger className="hover:no-underline">
                <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 text-left hover:text-primary dark:hover:text-primary transition-colors">
                  Step 3: Receive Feedback
                </h2>
              </AccordionTrigger>
              <AccordionContent className="pt-2">
                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                  Get detailed feedback on your performance, including strengths, areas for improvement,
                  and an overall rating score out of 10.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>
    </>
  );
};

export default HowItWorks;
