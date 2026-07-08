"use client";
import React, { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const AddNewInterview = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const clearForm = () => {
    setJobPosition("");
    setJobDesc("");
    setJobExperience("");
    setError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobPosition, jobDesc, jobExperience }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to create interview. Please try again.");
        return;
      }

      setOpenDialog(false);
      clearForm();
      router.push("/dashboard/interview/" + data.mockId);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgb(99 102 241 / 0.15)", borderColor: "rgb(99 102 241 / 0.4)" }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="p-10 rounded-xl border border-slate-200 bg-slate-50 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[140px] text-center"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="text-lg font-bold text-slate-800">+ Add New</h2>
        <p className="text-xs text-slate-400 mt-1 font-medium">Create a new AI mock interview profile</p>
      </motion.div>

      <Dialog open={openDialog} onOpenChange={(val) => { if(!val) { setOpenDialog(false); clearForm(); } }}>
        <DialogContent className="max-w-2xl rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900">
              Tell us more about your job interview
            </DialogTitle>
            <DialogDescription>
              <motion.form 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                onSubmit={onSubmit}
              >
                <div className="my-3">
                  <h2 className="text-sm text-slate-500 mb-4 font-medium">
                    Add details about your job position, job description and
                    years of experience.
                  </h2>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm"
                    >
                      {error}
                    </motion.div>
                  )}

                  <div className="mt-6 my-3 text-left">
                    <label className="text-sm font-semibold text-slate-700">Job Role / Job Position</label>
                    <Input
                      className="mt-2 rounded-lg border-slate-200 focus-visible:ring-indigo-500"
                      placeholder="Ex. Full Stack Developer"
                      value={jobPosition}
                      required
                      onChange={(e) => {
                        setJobPosition(e.target.value);
                        setError("");
                      }}
                    />
                  </div>
                  <div className="my-5 text-left">
                    <label className="text-sm font-semibold text-slate-700">
                      Job Description / Tech Stack (In Short)
                    </label>
                    <Textarea
                      className="mt-2 rounded-lg border-slate-200 focus-visible:ring-indigo-500"
                      placeholder="Ex. React, Angular, Node.js, MySQL, NoSQL, Python"
                      value={jobDesc}
                      required
                      onChange={(e) => {
                        setJobDesc(e.target.value);
                        setError("");
                      }}
                    />
                  </div>
                  <div className="my-5 text-left">
                    <label className="text-sm font-semibold text-slate-700">Years of Experience</label>
                    <Input
                      className="mt-2 rounded-lg border-slate-200 focus-visible:ring-indigo-500"
                      placeholder="Ex. 5"
                      min="0"
                      max="50"
                      type="number"
                      value={jobExperience}
                      required
                      onChange={(e) => {
                        setJobExperience(e.target.value);
                        setError("");
                      }}
                    />
                  </div>
                </div>
                <div className="flex gap-4 justify-end mt-8">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setOpenDialog(false);
                      clearForm();
                    }}
                    className="rounded-lg"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={loading} className="rounded-lg px-6">
                    {loading ? (
                      <>
                        <LoaderCircle className="animate-spin mr-2 h-4 w-4" />
                        Generating from AI...
                      </>
                    ) : (
                      "Start Interview"
                    )}
                  </Button>
                </div>
              </motion.form>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewInterview;
