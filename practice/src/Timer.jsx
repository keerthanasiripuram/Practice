// no usng of for, while loop instd go vth these in useeffct else ui gts blckd
//timers
// API calls
// event listeners
// subscriptions
// DOM updates
// hh:mm:ss

// Hours : Minutes : Seconds

// Example: 01:04:32
//sec->min sec/60
//sec->hr: (sec->min)/60
import { useEffect, useState,useMemo } from "react"
export function Timer(){
    const [time,setTime]=useState(0)
    const [start,setStart]=useState(false)
    useEffect(()=>{
        let timer;
        if(start)
        {
        timer = setInterval(()=>setTime((prev)=>prev+1),1000)
        }
        return ()=>clearInterval(timer)
    },[start])
    const handleStart=()=>{
        setStart(true)
    }
    const handlePause=()=>{
        console.log("[ause")
        setStart(prev=>!prev)
    }
    const handleStop=()=>{
        console.log("stop")
        setStart(false)
        setTime(0)
    }
    const exactTime=useMemo(()=>{
        return Math.floor(time/3600)+"hh"+Math.floor((time%3600)/60)+"mm"+time%60+"ss"
    },[time])
    return(
        <>
            Time:{exactTime}
            <button onClick={handleStart}>Start</button>
            <button onClick={handlePause}>Pause</button>
            <button onClick={handleStop}>Stop</button>
        </>
    )
}