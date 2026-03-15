export function RecursiveDisplay({processedTree,handleAdd,handleDelete,handleEdit,handleDragStart,handleDrop})
{
        const folder={
        backgroundColor:"yellow",
        width:"150px",
        height:"50px",
        borderRadius:"5px",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"column"
    }
    const buttonActions={
        display:"flex"
    }
    // jsx can be wrtn like anythng else
    return(
        <>
        {processedTree.map((fld)=>(
            <>
            <div style={{marginLeft: 20*fld.depth}} key={fld.id}>
            <div style={folder} draggable
            onDragStart={() => handleDragStart(fld)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
            if(fld.type === "folder"){
                handleDrop(fld)
            }
            }}>
                {fld.name}
                <div style={buttonActions}>
                <button onClick={()=>handleAdd(fld)} style={{height:"30px", width:"40px"}}>Add</button>
                <button onClick={()=>{handleDelete(fld)}}>Delete</button>
                <button
                  onClick={() => {
                    handleEdit(fld);
                  }}
                >
                  Edit
                </button>
                </div>
            </div>
            </div>
                        {fld.children && fld.children.length>0 && (
                    <RecursiveDisplay
                        processedTree={fld.children}
                        handleAdd={handleAdd}
                        handleDelete={handleDelete}
                        handleEdit={handleEdit}
                        handleDragStart={handleDragStart}
                        handleDrop={handleDrop}
                    />
                )}
                </>
        ))}
        </>
    )
}