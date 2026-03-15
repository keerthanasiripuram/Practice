import { useState } from "react"

// !file
// ? UploadUI
// : file.size > 10 * 1024 * 1024
// ? FileTooLarge
// : !fileData
// ? Loading
// : Preview

// these are main events  onDragOver={(e)=>e.preventDefault()}
            // onDrag={(e)=>{
            //     e.preventDefault()
            //     const droppedFiles = e.dataTransfer.files[0]
            //     handleFile({target:{files:[droppedFiles]}})
            // }}
export function FileUpload(){
    //styles
    const normalFile = {width:"300px",height:"200px",
        backgroundColor:"blue",
        display:"flex",flexDirection:"column",
        justifyContent:"center",alignItems:"center",
        '&.drag-over':{
            backgroundColor:"red"
        }
    }
    const [file,setFile] = useState(null)
    const [fileData,setFileData] = useState('')
    const [loadValue,setLoadValue]=useState(0)
    const [dragging,setDragging] = useState(false)
    console.log("file",file)
    const handleFile=(e)=>{
        const selectedFile = e.target.files[0]
        setFile(selectedFile)
        if(selectedFile)
        {
            const fileReader = new FileReader()
            fileReader.onloadend=(e)=>{
                setTimeout(()=>{
                    setFileData(e.target.result)
                },500)
            }
            fileReader.readAsDataURL(selectedFile)
                if(e.lengthComputable)
                {
                    const progress = Math.round((e.loaded/e.total)*100)
                    console.log("progrs",progress)
                    setLoadValue(progress)
                }
            }
        }
    const handleFileDelete =()=>{
        setFile(null)
        setFileData('')
        setLoadValue(0)
    }
    console.log("filedata",fileData)
    console.log("size",file)
    console.log("loading",file && !fileData)
    console.log("dragging",dragging)
    return(
        <>
        {!file ? (<div 
            onDragEnter={()=>setDragging(true)}
            onDragLeave={()=>setDragging(false)}
            onDrop={()=>setDragging(false)}
            onDragOver={(e)=>e.preventDefault()}
            onDrag={(e)=>{
                e.preventDefault()
                const droppedFiles = e.dataTransfer.files[0]
                handleFile({target:{files:[droppedFiles]}})
            }}
            style={normalFile}>
            <input type="file" accept=".png" onChange={handleFile}/>
            <p>{dragging ? "Drop file here" : "Upload .png"}</p>
        </div>) : 
        file && file.size > 10 *1024 * 1024 ? 
        <p>"File size exceeded"</p> :
        !fileData ? 
        <p>Loading..... {loadValue}</p> :
        <>
        <img src={fileData} width="300px" height="200px" alt={file.name}/>
        <p>{file.size} kb</p>
        <button onClick={handleFileDelete}>Delete</button>
        </> 
        }
        </>
    )
}