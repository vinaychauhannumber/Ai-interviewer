"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Webcam from "react-webcam";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { 
  Mic, 
  Volume2, 
  Video, 
  VideoOff, 
  LoaderCircle, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  RefreshCw,
  Upload 
} from "lucide-react";

const Interview1to1 = () => {
  const [stage, setStage] = useState("setup"); // 'setup' | 'live' | 'evaluation'
  const [jobPosition, setJobPosition] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(false);
  const [parsing, setParsing] = useState(false);

  // Live Interview State
  const [history, setHistory] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [currentResponse, setCurrentResponse] = useState("");
  const [userAnswer, setUserAnswer] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [webcamEnabled, setWebcamEnabled] = useState(true);
  const [currentRound, setCurrentRound] = useState(1);
  const [isFinished, setIsFinished] = useState(false);

  // Audio recording ref
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  // Evaluation state
  const [evaluation, setEvaluation] = useState(null);

  // Speech synthesis configuration
  const speakText = (text) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const englishVoice = voices.find((v) => v.lang.startsWith("en-"));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Start conversational interview
  const startInterview = async (e) => {
    e.preventDefault();
    if (!jobPosition.trim() || !jobDesc.trim() || !resumeText.trim()) {
      toast.warning("Please fill in all the required fields.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/interview1to1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          jobPosition, 
          jobExperience, 
          jobDesc, 
          resumeText, 
          history: [] 
        }),
      });

      if (!res.ok) throw new Error("Failed to start interview");

      const data = await res.json();
      setCurrentQuestion(data.nextQuestion);
      setCurrentResponse(data.response);
      setHistory([
        { role: "model", text: `${data.response} ${data.nextQuestion}` }
      ]);
      setStage("live");
      
      // Speak AI greeting and first question
      setTimeout(() => {
        speakText(`${data.response} ${data.nextQuestion}`);
      }, 500);

    } catch (err) {
      toast.error(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // Submit Answer & load next turn
  const submitAnswer = async () => {
    if (!userAnswer.trim()) {
      toast.warning("Please type or record an answer before submitting.");
      return;
    }

    try {
      setLoading(true);
      window.speechSynthesis.cancel();

      // Append user response to history
      const updatedHistory = [
        ...history,
        { role: "user", text: userAnswer }
      ];
      setHistory(updatedHistory);

      const res = await fetch("/api/interview1to1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          jobPosition, 
          jobExperience, 
          jobDesc, 
          resumeText, 
          history: updatedHistory 
        }),
      });

      if (!res.ok) throw new Error("Failed to load next question");

      const data = await res.json();
      setCurrentQuestion(data.nextQuestion);
      setCurrentResponse(data.response);
      setIsFinished(data.isFinished);

      // Append model response to history
      setHistory(prev => [
        ...prev,
        { role: "model", text: `${data.response} ${data.nextQuestion}` }
      ]);

      setUserAnswer("");
      setCurrentRound(prev => prev + 1);

      // Speak response
      speakText(`${data.response} ${data.nextQuestion}`);

    } catch (err) {
      toast.error("Failed to load next conversational response.");
    } finally {
      setLoading(false);
    }
  };

  // Recording audio answers
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        stream.getTracks().forEach((t) => t.stop());
        
        // Transcribe audio using endpoint
        try {
          setLoading(true);
          const formData = new FormData();
          formData.append("audio", audioBlob, "recording.webm");

          const res = await fetch("/api/transcribe", {
            method: "POST",
            body: formData,
          });

          if (!res.ok) throw new Error("Transcription failed");
          const data = await res.json();
          setUserAnswer(prev => (prev + " " + data.transcription).trim());
        } catch {
          toast.error("Failed to transcribe audio answer.");
        } finally {
          setLoading(false);
        }
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch {
      toast.error("Microphone access denied. Check your permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  // Handle resume PDF parsing
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Please upload a valid PDF resume file.");
      return;
    }

    try {
      setParsing(true);
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/parse-pdf", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to parse PDF");
      const data = await res.json();

      setResumeText(data.text);
      toast.success("Resume parsed successfully!");
    } catch (err) {
      toast.error("Error parsing PDF resume. Please paste the text manually.");
    } finally {
      setParsing(false);
    }
  };

  // Compile final performance report
  const compileEvaluation = async () => {
    try {
      setLoading(true);
      window.speechSynthesis.cancel();

      const res = await fetch("/api/interview1to1/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          history, 
          jobPosition, 
          jobDesc, 
          resumeText 
        }),
      });

      if (!res.ok) throw new Error("Failed to evaluate performance");

      const data = await res.json();
      setEvaluation(data);
      setStage("evaluation");
    } catch {
      toast.error("Could not compile performance scorecard.");
    } finally {
      setLoading(false);
    }
  };

  const restartInterview = () => {
    setStage("setup");
    setHistory([]);
    setCurrentQuestion("");
    setCurrentResponse("");
    setUserAnswer("");
    setIsSpeaking(false);
    setIsRecording(false);
    setCurrentRound(1);
    setIsFinished(false);
    setEvaluation(null);
  };

  return (
    <div className="py-10 max-w-6xl mx-auto px-4">
      
      {/* 1. SETUP STAGE */}
      {stage === "setup" && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl"
        >
          <div className="flex items-center gap-3 justify-center mb-6">
            <Sparkles className="text-primary h-8 w-8 animate-pulse" />
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">1:1 AI Interview</h2>
          </div>
          
          <p className="text-slate-500 text-sm text-center mb-8 font-medium">
            Engage in a live, real-time conversational interview customized to your background and the target role criteria. 
          </p>

          <form onSubmit={startInterview} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-left md:col-span-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Job Role / Position</label>
                <Input
                  className="mt-2 rounded-xl focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800"
                  placeholder="Ex. React Developer"
                  value={jobPosition}
                  required
                  onChange={(e) => setJobPosition(e.target.value)}
                />
              </div>
              
              <div className="text-left">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Years of Experience</label>
                <Input
                  className="mt-2 rounded-xl focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800"
                  placeholder="Ex. 2"
                  type="number"
                  min="0"
                  max="50"
                  value={jobExperience}
                  onChange={(e) => setJobExperience(e.target.value)}
                />
              </div>
            </div>

            <div className="text-left">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Job Description / Requirements</label>
              <Textarea
                className="mt-2 rounded-xl focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800 min-h-[90px]"
                placeholder="Paste the job description or core technical requirements here..."
                value={jobDesc}
                required
                onChange={(e) => setJobDesc(e.target.value)}
              />
            </div>

            <div className="text-left">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Upload Resume (PDF)</label>
                {parsing && (
                  <span className="flex items-center gap-2 text-xs text-indigo-500 font-semibold animate-pulse">
                    <LoaderCircle className="animate-spin h-3.5 w-3.5" /> Parsing resume...
                  </span>
                )}
              </div>
              <Input
                type="file"
                accept=".pdf"
                onChange={handleResumeUpload}
                disabled={parsing}
                className="mt-2 rounded-xl focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800 cursor-pointer text-slate-600 dark:text-slate-300 py-2 h-auto"
              />
            </div>

            <div className="text-left">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Your Resume / Background (Text view)</label>
              <Textarea
                className="mt-2 rounded-xl focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800 min-h-[120px]"
                placeholder="Parsed resume content will show up here, or you can paste/edit it manually..."
                value={resumeText}
                required
                onChange={(e) => setResumeText(e.target.value)}
              />
            </div>

            <Button type="submit" disabled={loading || parsing} className="w-full rounded-xl py-6 mt-8 font-bold flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin h-5 w-5" />
                  Initializing Live Room...
                </>
              ) : (
                <>
                  Start Live AI Interview <ArrowRight className="h-5 w-5" />
                </>
              )}
            </Button>
          </form>
        </motion.div>
      )}

      {/* 2. LIVE INTERVIEW ROOM */}
      {stage === "live" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Webcam & Avatar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-950 rounded-3xl overflow-hidden relative border border-slate-800 shadow-lg aspect-video lg:aspect-square flex items-center justify-center"
            >
              {webcamEnabled ? (
                <Webcam
                  mirrored={true}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <VideoOff className="h-12 w-12" />
                  <p className="text-xs font-semibold">Camera is disabled</p>
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                <Button 
                  size="sm" 
                  variant="secondary" 
                  onClick={() => setWebcamEnabled(!webcamEnabled)}
                  className="rounded-full bg-slate-900/80 text-white backdrop-blur-sm border border-slate-700 hover:bg-slate-800"
                >
                  {webcamEnabled ? <VideoOff className="h-4 w-4 mr-2" /> : <Video className="h-4 w-4 mr-2" />}
                  {webcamEnabled ? "Disable Camera" : "Enable Camera"}
                </Button>
              </div>
            </motion.div>

            {/* AI Speaker Wave Visualizer */}
            <motion.div 
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="relative flex items-center justify-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-gradient-to-tr from-primary to-indigo-500 ${isSpeaking ? "scale-105" : ""}`}>
                    AI
                  </div>
                  {isSpeaking && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-30 animate-ping"></span>
                  )}
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-slate-800 dark:text-white">Interviewer Status</h4>
                  <p className="text-xs text-slate-400 font-medium">
                    {isSpeaking ? "Speaking question aloud..." : "Waiting for response..."}
                  </p>
                </div>
              </div>
              
              {/* Soundwaves Animation */}
              <div className="flex items-end gap-1 h-6">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <motion.div
                    key={idx}
                    animate={isSpeaking ? { height: [6, 24, 6] } : { height: 6 }}
                    transition={{ repeat: Infinity, duration: 0.5 + idx * 0.1, ease: "easeInOut" }}
                    className="w-1 bg-indigo-500 rounded-full"
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: AI Turn / Response Panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-bold text-indigo-500 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 rounded-full">
                    Round {currentRound} / 3
                  </span>
                  
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => speakText(`${currentResponse} ${currentQuestion}`)}
                    className="text-slate-600 dark:text-slate-300 hover:text-primary rounded-xl"
                  >
                    <Volume2 className="h-5 w-5 mr-2" /> Replay Audio
                  </Button>
                </div>

                <div className="space-y-4 text-left">
                  {currentResponse && (
                    <p className="text-sm italic text-slate-400 font-medium leading-relaxed">
                      "{currentResponse}"
                    </p>
                  )}
                  
                  <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white leading-relaxed">
                    {currentQuestion}
                  </h3>
                </div>
              </div>

              {/* User Answer Container */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-left">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Your Answer</label>
                
                <Textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="mt-3 rounded-2xl min-h-[120px] focus-visible:ring-indigo-500 border-slate-200 dark:border-slate-800"
                  placeholder="Record your response or type it directly here..."
                />

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
                  {/* Speech Recording Toggle */}
                  <Button
                    type="button"
                    variant={isRecording ? "destructive" : "outline"}
                    onClick={isRecording ? stopRecording : startRecording}
                    disabled={loading}
                    className="w-full sm:w-auto rounded-xl flex items-center justify-center gap-2 px-6"
                  >
                    {isRecording ? (
                      <>
                        <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                        Stop Recording...
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 text-indigo-500" /> Record Answer
                      </>
                    )}
                  </Button>

                  {/* Submission triggers */}
                  <div className="flex gap-3 w-full sm:w-auto">
                    {isFinished ? (
                      <Button 
                        onClick={compileEvaluation} 
                        disabled={loading} 
                        className="w-full sm:w-auto rounded-xl px-8 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 font-bold"
                      >
                        {loading ? <LoaderCircle className="animate-spin h-5 w-5 mr-2" /> : <CheckCircle className="h-5 w-5 mr-2" />}
                        Finish & Evaluate
                      </Button>
                    ) : (
                      <Button 
                        onClick={submitAnswer} 
                        disabled={loading || !userAnswer.trim()} 
                        className="w-full sm:w-auto rounded-xl px-8 font-bold flex items-center gap-2"
                      >
                        {loading && <LoaderCircle className="animate-spin h-4 w-4" />}
                        Submit Answer <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* 3. EVALUATION SCORECARD */}
      {stage === "evaluation" && evaluation && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-xl text-left"
        >
          {/* Evaluation Hero */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Performance Scorecard</h2>
              <p className="text-slate-400 font-medium mt-1">1:1 AI Mock Interview Summary for {jobPosition}</p>
            </div>
            
            <div className="flex flex-col items-center justify-center bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl p-4 w-32 h-32">
              <span className="text-xs font-bold text-indigo-500 tracking-wider">RATING</span>
              <span className="text-3xl font-extrabold text-slate-800 dark:text-white mt-1">{evaluation.rating}</span>
              <span className="text-xxs text-slate-400 font-medium">/ 10</span>
            </div>
          </div>

          {/* Feedback & Bullet lists */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">General Review</h3>
            <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed text-sm md:text-base">
              {evaluation.feedback}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {/* Strengths */}
              <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/50 dark:border-emerald-900/20 rounded-2xl p-6">
                <h4 className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" /> Key Strengths
                </h4>
                <ul className="mt-4 space-y-2">
                  {evaluation.strengths.map((str, idx) => (
                    <li key={idx} className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex gap-2">
                      <span className="text-emerald-500">•</span> {str}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="bg-red-50/50 dark:bg-red-950/20 border border-red-100/50 dark:border-red-900/20 rounded-2xl p-6">
                <h4 className="font-bold text-red-800 dark:text-red-300 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-red-500 animate-pulse" /> Areas of Growth
                </h4>
                <ul className="mt-4 space-y-2">
                  {evaluation.weaknesses.map((weak, idx) => (
                    <li key={idx} className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex gap-2">
                      <span className="text-red-500">•</span> {weak}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Breakdown List */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Question Breakdown</h3>
            
            <div className="space-y-6">
              {evaluation.breakdown.map((item, idx) => (
                <div key={idx} className="border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/40 dark:bg-slate-900/20">
                  <div className="flex justify-between items-center gap-4 mb-3">
                    <span className="text-sm font-bold text-slate-800 dark:text-white">Q{idx + 1}: {item.question}</span>
                    <span className="text-xs font-bold text-indigo-500 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/40 rounded-full">
                      Score: {item.score}/10
                    </span>
                  </div>
                  
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="text-slate-600 dark:text-slate-400">
                      <strong className="text-slate-700 dark:text-slate-200">Your Answer:</strong> "{item.userAnswer}"
                    </p>
                    <p className="text-indigo-600 dark:text-indigo-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <strong className="text-indigo-700 dark:text-indigo-300">Feedback:</strong> {item.feedback}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 justify-end mt-12">
            <Button variant="outline" onClick={restartInterview} className="rounded-xl px-6">
              <RefreshCw className="h-4 w-4 mr-2" /> Start Another Interview
            </Button>
            <Button onClick={() => window.location.href = "/dashboard"} className="rounded-xl px-6 font-bold">
              Go to Dashboard
            </Button>
          </div>
        </motion.div>
      )}

    </div>
  );
};

export default Interview1to1;
