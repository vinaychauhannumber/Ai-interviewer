"use client";

import React from 'react'
import { Button } from "@/components/ui/button";
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

const InterviewItemCard = ({interview}) => {
    const router = useRouter()
    
    const onStart = ()=>{
        router.push("/dashboard/interview/"+interview?.mockId)
    }
    
    const onFeedback = ()=>{
        router.push("/dashboard/interview/"+interview?.mockId+"/feedback")
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgb(99 102 241 / 0.15)", borderColor: "rgb(99 102 241 / 0.4)" }}
            transition={{ duration: 0.3 }}
            className="border border-slate-200 shadow-sm rounded-xl p-5 bg-white transition-all duration-300"
        >
            <h2 className='font-bold text-lg text-primary' >{interview?.jobPosition}</h2>
            <h2 className='text-sm text-slate-500 font-medium mt-1' >{interview?.jobExperience} Years of Experience</h2>
            <h2 className="text-xs text-slate-400 mt-2" >Created: {interview.createdAt}</h2>

            <div className='flex justify-between mt-5 gap-3' >
                <Button variant="super" onClick={onFeedback} size="sm" className="w-full transition-transform active:scale-95 duration-100" >Feedback</Button>
                <Button variant="superOutline" onClick={onStart} size="sm" className="w-full transition-transform active:scale-95 duration-100">Start</Button>
            </div>
        </motion.div>
    )
}

export default InterviewItemCard