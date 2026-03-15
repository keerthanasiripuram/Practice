import { useState } from "react"
// LEARNINGS:
// 1. never do any oprtns on state, do it on prev
// 2. nonneed of intial state cz its nt typescrpt and [] can accpt anythng here 
// setFiles((prev)=>[...prev,{file,preview:"",progress:0}]) uh r sayng dat this arr contains these
// 3.smtyms ui wnt render cz of msng retrun whn usng {} in map 
// sol:instd of retrn{} drctly use () , fr debuggng purpse i.e to wrte console use retrn {} and wrte console
// 4. recived undefined whn usng map these occur whn nt usng retrn whn usd {}
export function MultiFileUpload(){
    //styles
    const normalFile = {width:"300px",height:"200px",
        backgroundColor:"blue",
        display:"flex",flexDirection:"column",
        justifyContent:"center",alignItems:"center",
        '&.drag-over':{
            backgroundColor:"red"
        }
    }
    const [files,setFiles] = useState([])
    const [dragging,setDragging] = useState(false)
    console.log("file",files)
    const handleFile=(e)=>{
        const selectedFiles = Array.from(e.target.files)
        selectedFiles.forEach((file)=>{
            const fileReader = new FileReader()
            fileReader.onloadend=(e)=>{
                const preview = e.target.result
                setFiles((prev)=>{
                    return prev.map((item)=>{
                        return item.file === file ? { ...item, preview, progress:100 } : item
                    })
                })
            }
            setFiles((prev)=>[...prev,{file,preview:"",progress:0}])
            fileReader.readAsDataURL(file)
                if(e.lengthComputable)
                {
                    const progress = Math.round((e.loaded/e.total)*100)
                    setFiles((prev)=>
                    prev.map((item)=>{
                        return item.file === file ? {...item, progress} : item
                    }))
                }
        })
        }
    const handleFileDelete =(name)=>{
        console.log("name",name)
        // const remaining = files.filter((item)=>item.name!==name) // never do any oprtns on state, do it on prev
        setFiles(prev=>prev.filter((item)=>item.file.name!==name))
    }
    return(
        <>
        {files.length == 0 ? (<div 
            onDragEnter={()=>setDragging(true)}
            onDragLeave={()=>setDragging(false)}
            onDrop={()=>setDragging(false)}
            onDragOver={(e)=>e.preventDefault()}
            onDrag={(e)=>{
                e.preventDefault()
                const droppedFiles = e.dataTransfer.files
                handleFile({target:{files:[droppedFiles]}})
            }}
            style={normalFile}>
            <input multiple type="file" accept=".png" onChange={handleFile}/>
            <p>{dragging ? "Drop file here" : "Upload .png"}</p>
        </div>) : 
        files.map((item,index)=>
                    item.file && item.file.size > 10 *1024 * 1024 ? 
        <p>"File size exceeded"</p> :
        !item.preview? 
        <p>Loading..... {item.progress}</p> :
        <div key={index}>
        <img src={item.preview} width="300px" height="200px" alt={item.file.name}/>
        <p>{item.file.size} kb</p>
        <button onClick={()=>handleFileDelete(item.file.name)}>Delete</button>
        </div> 
        )
        }
        </>
    )
}