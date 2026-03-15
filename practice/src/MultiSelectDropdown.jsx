import { useState } from "react"
export function MultiSelectDropdown(){
    const [singleSelect,setSingleSelect]=useState('hyd')
    const [multiSelect,setMultiSelect]=useState([])
    const handleMultiSelect=(e)=>{
        const values = [...e.target.selectedOptions].map(option => option.value)
        setMultiSelect(values)
    }
    const options=[
        {id:1,name:"Hyderabad",value:"hyd"},
        {id:2,name:"Bangalore",value:"blr"},
        {id:3,name:"USA",value:"usa"}
    ]
    const[open,setOpen]=useState(false)
    const [customSelect,setCustomSelect]=useState([])
        const handleCustomSelect=(value)=>{
        if(customSelect.includes(value))
        {
            setCustomSelect(customSelect.filter((ele)=>ele!==value))
        }
        else{
            setCustomSelect((prev)=>[...prev,value])
        }
    }
    console.log("single",singleSelect)
    console.log("multiple",multiSelect)
    console.log("customslect",customSelect)
    return(
        <>
            <select value={singleSelect} onChange={(e)=>setSingleSelect(e.target.value)}>
                <option value="hyd">Hyderabad</option>
                <option value="blr">Bangalore</option>
                <option value="usa">USA</option>
            </select>
            <select multiple value={multiSelect} onChange={handleMultiSelect}>
                <option value="hyd">Hyderabad</option>
                <option value="blr">Bangalore</option>
                <option value="usa">USA</option>
            </select>
            <h1>Custom Multi Select</h1>
            <div 
            style={{border:'1px solid grey', cursor:'pointer'}}
            onClick={()=>setOpen(!open)}>{customSelect.length > 0 ? customSelect.join(", ") : "Select Cities"}</div>
            {open&&options.map((option)=>(
                <>
                <input type="checkbox" key={option.id} 
                value={option.value} 
                onChange={()=>handleCustomSelect(option.value)}
                checked={customSelect.includes(option.value)}
                />
                {option.name}
                <br/>
                </>
            ))}
        </>
    )
}