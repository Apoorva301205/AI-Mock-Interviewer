"use client"
import { db } from '@/utils/db'
import { UserAnswer } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronsUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'



function Feedback() {

  const params=useParams();
  const interviewId = params?.interviewId;

  const [feedbackList,setFeedbackList]=useState([]);
  const router=useRouter();

  useEffect(()=>{
    GetFeedback();
  },[])

  const GetFeedback=async()=>{
    const result=await db.select()
    .from(UserAnswer)
    .where(eq(UserAnswer.mockIdRef,interviewId))
    .orderBy(UserAnswer.id);

    console.log(result);
    setFeedbackList(result);
  
  }
  return (
    <div className='p-10'>
      

      {feedbackList.length==0?
      <h2 className='font-bold text-xl text-gray-500'>No Interview Feedback Record Found!</h2>
       :
      <>

      <h2 className='text-4xl font-bold text-green-500'>Congratulations!</h2>
      <h2 className='text-xl font-semibold'>Here is your interview feedback</h2>
      <h2 className='text-primary text-lg my-2'>Your overall rating: <strong>7/10</strong></h2>
      <h2 className='text-sm text-gray-400'>Here’s a breakdown of the interview questions, the correct answers, how you responded, and the feedback you received for improvement.</h2>

      {feedbackList&&feedbackList.map((item,index)=>(
        <Collapsible key={index} className='mt-5'>
        <CollapsibleTrigger className='p-2 bg-secondary rounded-lg my-2 text-left flex justify-between gap-7 w-full'>{item.question} <ChevronsUpDown className='h-5 w-5'/></CollapsibleTrigger>
        <CollapsibleContent> 
        <div className='flex flex-col gap-2'>
          <h2 className='text-red-500 p-2 border rounded-lg'>
            <strong>Rating:</strong>
            {item.rating}
          </h2>
          <h2 className='p-2 border-red-50 rounded-lg bg-red-50 text-sm text-red-800'><strong>Your Answer:</strong>{item.userAns}</h2>
          <h2 className='p-2 border-green-50 rounded-lg bg-green-50 text-sm text-green-800'><strong>Correct Answer:</strong>{item.correctAns}</h2>
          <h2 className='p-2 border-blue-50 rounded-lg bg-blue-50 text-sm text-primary'><strong>Feedback:</strong>{item.feedback}</h2>
        </div>
        </CollapsibleContent>
        </Collapsible>

        ))}

</>}

        <Button onClick={()=>router.replace('/dashboard')}>Back to Home</Button>
    </div>
  )
}

export default Feedback
