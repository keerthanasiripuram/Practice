import {useState,useEffect} from "react"
export function AutoComplete(){
    const [items,setItems]=useState([])
    const [search,setSearch]=useState('')
    const [suggestions,setSuggestions] = useState([])
    const loadMore=async()=>{
        const res= await fetch('https://jsonplaceholder.typicode.com/posts');
        console.log("res",res)
        const data = await res.json();
        // setItems((prev)=>[...prev,...data])
        setItems(data)
    }   
    useEffect(()=>{
        loadMore()
    },[])
    useEffect(()=>{
        const filteredData = search.length>0 ? items.filter((item)=>item.title.toLowerCase().includes(search.toLowerCase())) : []
        setSuggestions([...filteredData])
    },[search])
    const handleItem=(suggestion)=>{
        const item = items.filter((ele)=>{
            return ele.id === suggestion.id
        })
        console.log("<<<<<<<<<<<<itemmmmm,item",item)
        setItems(item)
        setSearch(suggestion.title)
        setSuggestions([])
    }
    console.log("<<fileterd",suggestions)
    console.log("<<<item,",items)
    return(
        <>
        <div style={{display:"flex",flexDirection:"column"}}>
        <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
        {suggestions.length>0 && <div style={{ height:"50px", overflow:"auto", backgroundColor:"red"}}>
            {
            suggestions.map((suggestion)=>(
                <button key={suggestion.id} onClick={()=>handleItem(suggestion)}>{suggestion.title}</button>
            ))
        }
        </div>}
        </div>
        <div>
        {
            items.map((item)=>(
                <p key={item.id}>{item.title}</p>
            ))
        }
        </div>
        </>
    )
}