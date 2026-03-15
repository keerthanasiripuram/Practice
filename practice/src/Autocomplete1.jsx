import { useState, useEffect } from "react"

export function AutoComplete1(){
  
  const [items,setItems] = useState([])
  const [results,setResults] = useState([])
  const [search,setSearch] = useState("")
  const [debouncedSearch,setDebouncedSearch] = useState("")
  const [suggestions,setSuggestions] = useState([])
  const [activeIndex,setActiveIndex] = useState(-1)
  const loadData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await res.json()
    setItems(data)
    setResults(data)
  }

  useEffect(()=>{
    loadData()
  },[])

  // Debounce search
  useEffect(()=>{
    const timer = setTimeout(()=>{
      setDebouncedSearch(search)
    },300)

    return ()=>clearTimeout(timer)

  },[search])

  //. ---with debounce (needed whn filterng dne at backend via api)

  useEffect(()=>{

  if(debouncedSearch === ""){
    setSuggestions([])
    return
  }

  const filtered = items.filter(item =>
    item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  )

  setSuggestions(filtered)

},[debouncedSearch,items])

const handleSearch = (e)=>{
  const value = e.target.value
  setSearch(value)

  if(value === ""){
    setResults(items)
    setSuggestions([])
  }
}

const handleSelect = (item)=>{

  setSearch(item.title)

  const filtered = items.filter(ele =>
    ele.title.toLowerCase().includes(item.title.toLowerCase())
  )

  setResults(filtered)

  setSuggestions([])
}

  // ---without debounce
// Click suggestion
//   const handleSelect = (item) => {
//     console.log("selctedddd")
//     setSearch(item.title)
//     setSuggestions([])
//     const filtered = items.filter(ele =>
//      ele.title.toLowerCase().includes(item.title.toLowerCase())
//    )
//    console.log("sugg",suggestions)
//    setResults(filtered)
//   }

//     const handleSearch=(e)=>{
//     const value = e.target.value
//     setSearch(value)
//     if(value==="")
//     {
//         setResults(items)
//         setSuggestions([])
//         return
//     }
//     const filtered = items.filter(item =>
//       item.title.toLowerCase().includes(search.toLowerCase())
//     )

//     setSuggestions(filtered)
//   }


  // Keyboard navigation
  const handleKeyDown = (e) => {
    console.log("hello")
    if(e.key === "ArrowDown"){
        console.log("heyy")
      setActiveIndex((prev) =>
      {
        console.log("prev",prev)
        console.log("sug len",suggestions.length)
        return prev < suggestions.length - 1 ? prev + 1 : prev
      }
      )
    }

    if(e.key === "ArrowUp"){
      setActiveIndex(prev =>
        prev > 0 ? prev - 1 : prev
      )
    }

    if(e.key === "Enter"){
      if(activeIndex >= 0){
        const selected = suggestions[activeIndex]
        handleSelect(selected)
      }
    }
  }

  return(
    <>
      <div style={{width:"300px",margin:"40px auto"}}>

        <input
          type="search"
          value={search}
          placeholder="Search..."
          onChange={handleSearch}
          onKeyDown={handleKeyDown}
          style={{width:"100%",padding:"8px"}}
        />

        {suggestions && suggestions.length > 0 && (
          <div
            style={{
              border:"1px solid #ccc",
              maxHeight:"150px",
              overflowY:"auto"
            }}
          >
            {suggestions.map((s,index)=>(
              <div
                key={s.id}
                onClick={()=>handleSelect(s)}
                style={{
                  padding:"8px",
                  cursor:"pointer",
                  backgroundColor:
                    index === activeIndex ? "#eee" : "white"
                }}
              >
                {s.title}
              </div>
            ))}
          </div>
        )}

      </div>

      <div style={{width:"500px",margin:"auto"}}>
        {results.map(item=>(
          <p key={item.id}>{item.title}</p>
        ))}
      </div>
    </>
  )
}