import { useState ,useRef,useEffect} from "react"
export function InfiniteScrolling(){
    const [items,setItems]=useState([])
    const [page,setPage]=useState(1)
    const loadRef=useRef(null)
    const loadMore=async()=>{
        const res= await fetch(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`);
        console.log("res",res)
        const data = await res.json();
        // setItems((prev)=>[...prev,...data])
        setItems([...items,...data])
        setPage((prev)=>prev+1)
    }   
    console.log("items",items)
    useEffect(()=>{
        const observer = new IntersectionObserver((entries)=>{
            if(entries[0].isIntersecting)
            {
                console.log("ehyyyyyy")
                loadMore()
            }
        })
        if(loadRef.current)
        {
        observer.observe(loadRef.current)
        }
        return ()=>observer.disconnect()
    },[page])
    return(
        <>
        {
            items.map((item)=>(
                <p key={item.id}>{item.title}</p>
            ))
        }
        <div ref={loadRef}>
            loading...
        </div>
        </>
    )
}


/// FLOW:
// Render (items = []) disply list vth empty
// ↓
// useEffect creates observer //dat <div ref={loadRef}>
        //     loading...
        // </div> does loadRef.current → <div>loading...</div> and thn intrsctn obsrvr hndled by brwsr it sees in viewport if 
        //it obsrves <div>loading...</div> then sets isintrstng to true
// ↓
// Observer watches loader div
// ↓
// Loader visible → API call (as we knw useeffct trgrs aftr ui chnges/render , nw it gt chnce n will be calld as page gt chngd)
// ↓
// setItems(...), also sets pge (as we knw fr every state chng it vl re-rndr ui also these updtes are dne in btch i.e though setitms
// chngs it wont re-rndr it wil wait fr setpge to chngs as thy are under sme btch i.e sme useefect, event,etc)
// ↓
// React state updated
// ↓
// React RE-RENDERS component
// ↓
// items.map() runs
// ↓
// Posts are printed on screen
//↓
// Observer watches loader div
// ↓
// page++
// ↓
// useEffect runs again
// ↓
// Observer checks again
// ↓
// User scrolls → loader visible
// ↓
// Next API call
// ↓
// setItems(...)
// ↓
// React re-renders again
// ↓
// items.map() prints more posts