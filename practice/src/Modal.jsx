import { useState, useEffect, useRef } from "react"
export function Modal()
{
    const [open,setOpen]=useState(false)
    const modalRef = useRef(null)
    useEffect(()=>{

    const handleKeyDown = (e)=>{
      if(e.key === "Escape"){
        setOpen(false)
      }
    }

    window.addEventListener("keydown",handleKeyDown)

    return ()=>{
      window.removeEventListener("keydown",handleKeyDown)
    }

  },[])

    useEffect(()=>{
        const handleOutSideClick = (event)=>{
            if(modalRef.current && !modalRef.current.contains(event.target))
            {
                setOpen(open)
            }
        }
        document.addEventListener("mousedown",handleOutSideClick)
        return ()=>{
            document.removeEventListener("mousedown",handleOutSideClick)
        }
    },[])
    return(
        <>
        {!open&&<button onClick={()=>setOpen(!open)}>Open Modal</button>}
        {open&&
        <div style={{width:"100vw",height:"100vh",backgroundColor:"rgba(0,0,0,0.5)",position:"relative"}}>
        <div ref={modalRef} style={{zIndex:"100",width:"300px",height:"200px",backgroundColor:"blue",position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}>
            <h1>Modal</h1>
            <button onClick={()=>setOpen(!open)}>Open Modal</button>
        </div>
        </div>
        }
        </>
    )
}
// OUTSIDE CLICK SHOULD CLOSE:
// vch means apart frm main modal evry other plce shld clse means event shld wrk there
// but hw uh check excpt dat sol: as we knw ref will gve dat elmnt so excpt ds refs currnt evrywhr evnt shld wrk