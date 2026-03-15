// intially empty-d
// single folder hvng -d
// nested folder each hvng files
// indentation-d
// add folder at any hierarchy-d
// delete folder at any hierarchy
// move folders
// rename folder
// follw abve oprtns fr file
// | Operation    | Method used                                 | Reason                |
// | ------------ | ------------------------------------------- | --------------------- |
// | Create (Add) | `push` (not in React) / `[...arr, newItem]` | create new array      |
// | Read         | `map` / `forEach` / `find`                  | just iterate          |
// | Update       | `map`                                       | replace specific item |
// | Delete       | `filter`                                    | remove item           |
//STRCTURE:
// 0
// :
// children
// :
// Array(3)
// 0
// :
// children
// :
// Array(2)
// 0
// :
// children
// :
// Array(1)
// 0
// :
// {parentId: 1773568576090, id: 1773568614968, name: 'file-3', depth: 3, type: 'file', …}
// length
// :
// 1
// [[Prototype]]
// :
// Array(0)
// depth
// :
// 2
// id
// :
// 1773568576090
// name
// :
// "fld-1.1.1"
// parentId
// :
// 1773568565066
// type
// :
// "folder"
// [[Prototype]]
// :
// Object
// 1
// :
// {parentId: 1773568565066, id: 1773568601261, name: 'file-2', depth: 2, type: 'file', …}
// length
// :
// 2
// [[Prototype]]
// :
// Array(0)
// depth
// :
// 1
// id
// :
// 1773568565066
// name
// :
// "fld-1.1"
// parentId
// :
// 1773568555488
// type
// :
// "folder"
// [[Prototype]]
// :
// Object
// 1
// :
// {parentId: 1773568555488, id: 1773568569949, name: 'fld-1.2', type: 'folder', depth: 1, …}
// 2
// :
// {parentId: 1773568555488, id: 1773568586818, name: 'file-1', depth: 1, type: 'file', …}
// length
// :
// 3
// [[Prototype]]
// :
// Array(0)
// depth
// :
// 0
// id
// :
// 1773568555488
// name
// :
// "fld-1"
// parentId
// :
// -1
// type
// :
// "folder"
// [[Prototype]]
// :
// Object
// 1
// :
// children
// :
// Array(1)
// 0
// :
// children
// :
// []
// depth
// :
// 1
// id
// :
// 1773568621060
// name
// :
// "file-4"
// parentId
// :
// 1773568559879
// type
// :
// "file"
// [[Prototype]]
// :
// Object
// length
// :
// 1
// [[Prototype]]
// :
// Array(0)
// depth
// :
// 0
// id
// :
// 1773568559879
// name
// :
// "fld-2"
// parentId
// :
// -1
// type
// :
// "folder"



// the monment uh r ctng file or folder strng childrn obslvy files dont need chldddrn but dats ok to mke it gnrc
// we are addng it cz in futre dat can hve chldrn

//PLANNING:
import { useMemo, useState } from "react";
import { RecursiveDisplay } from "./RecursiveDisplay";
export function FileExplorer() {
  const formStyles = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  };
  const folder = {
    backgroundColor: "yellow",
    width:"150px",
    height: "50px",
    borderRadius: "5px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  };
  const buttonActions = {
    display: "flex",
  };
  const [tree, setTree] = useState([]);
  const [formData, setFormData] = useState({ // shld i tke intial form values fr evry form
    id: null,
    parentId: -1,
    targetId: null,
    name: "",
    type: "folder",
    level: "same",
    depth: 0,
  });// why dont we add children here itslf vch can be [] or undefnf cz files dont hve one
  const [openForm, setOpenForm] = useState(true);
  const handleAdd = (node) => {
    // formData.depth = parent.depth
    // formData.parentId = parent.id
    setFormData((prev) => ({
      ...prev,
      depth: node.depth,
      parentId: node.parentId,
      targetId: node.id,
    }));
    setOpenForm(true);
  };
  const insertNode = (nodes, parentId, newNode) => {
    return nodes.map((node) => {
      if (node.id === parentId) {
        //1
        return {
          ...node,
          children: [...(node.children ?? []), newNode],
        };
      }

      // 2
      if (node.children) {
        // fr nested level 3,4,5... by 1 and 3rd cse we can hndle fr 2 levls only rest is recrsve call
        return {
          ...node,
          children: insertNode(node.children, parentId, newNode),
        };
      }
      //3
      return node;
    });
  };
  const insertSameLevelNode = (nodes, targetId, newNode) => {
  let result = []

  for (let node of nodes) {

    if (node.id === targetId) {
      result.push(node, newNode)
      continue
    }

    if (node.children) {
      const children = insertSameLevelNode(node.children, targetId, newNode)

      if (children !== node.children) {
        node = { ...node, children }
      }
    }

    result.push(node)
  }

  return result
}
//   const insertSameLevelNode = (nodes, targetId, newNode) => {
//     console.log("nodes", nodes);
//     console.log("targtid", targetId);
//     let result = [];

//     for (let node of nodes) {
//       result.push(node); //3 as 1

//       // SAME LEVEL OF ROOT NODE
//       if (node.id === targetId) {
//         //new one
//         result.push(newNode);
//       }

//       // 1 as 3 bt here need to chck some
//       // SAME LEVEL OF NESTED NODE
//       else if (node.children?.some((child) => child.id === targetId)) {
//         node = {
//           ...node,
//           children: [...node.children, newNode],
//         };
//         result[result.length - 1] = node;
//       }

//       // 2 as 4 nested ones
//       else if (node.children) {
//         node = {
//           ...node,
//           children: insertSameLevelNode(node.children, targetId, newNode),
//         };
//         result[result.length - 1] = node;
//       }
//     }

//     return result;
//   };
  // const handleSubmit = ()=>{
  //     let newDepth = formData.depth
  //     let parentId = formData.parentId
  //     console.log("formdata",formData)
  //     if(formData.level!=="same")
  //     {

  //         // prev child is gng-dne by arr
  //         // nested chl;dr
  //         // shwng chldrn in o/p
  //         setTree((prev)=>{
  //             return prev.map((node)=>{
  //                 console.log("rec",node)
  //                 if(node.children===undefined)
  //                 {
  //                 return node.id === parentId ? {...node,children:[...(node.children ?? []),{parentId:node.id,id:Date.now(),name:formData.name,depth:node.depth+1}]} : node
  //                 }
  //                 else{
  //                     const children =  node.children.map((child)=>{
  //                             return child.id === parentId ? [...(node.children ?? []),{parentId:child.id,id:Date.now(),name:formData.name,depth:child.depth+1}] : child
  //                     })
  //                     return {...node, children}
  //                 }
  //             })
  //         })
  //     }
  //     else{
  //     setTree((prev)=>[...prev,{id:Date.now(),name:formData.name,depth:newDepth}])
  //     }
  //     setOpenForm(false)
  // }

  //     const handleSubmit = ()=>{
  //     let newDepth = formData.depth
  //     let parentId = formData.parentId
  //     console.log("formdata",formData)

  //     if(formData.level!=="same")
  //     {

  //         // prev child is gng-dne by arr
  //         // nested chl;dr
  //         // shwng chldrn in o/p
  //         const newNode = {
  //             parentId,
  //             id: Date.now(),
  //             name: formData.name,
  //             depth: newDepth + 1,
  //             children:[]
  //         }
  //         setTree((prev)=> insertNode(prev, parentId, newNode))
  //     }
  //     else{
  //     // setTree((prev)=>[...prev,{id:Date.now(),name:formData.name,depth:newDepth}])
  //     const newNode = {
  //             parentId,
  //             id: Date.now(),
  //             name: formData.name,
  //             depth: newDepth ,
  //             children:[]
  //         }
  //             if(parentId === -1){
  //         setTree(prev => [...prev, newNode])
  //     }else{
  //         console.log("hyyyy")
  //         setTree(prev => insertSameLevelNode(prev, parentId, newNode))
  //     }
  //     }
  //     setOpenForm(false)
  // }

  const handleFileRecursive = (nodes, newFile) => {
    return nodes.map((node) => {
      if (node.id === newFile.parentId) {
        return {
          ...node,
          children: [...(node.children ?? []), newFile],
        };
      }
      if (node.children) {
        return {
          ...node,
          children: handleFileRecursive(node.children, newFile),
        };
      }
      return node;
    });
  };
  const renameNode =(nodes,id,newName)=>{
    return nodes.map((node)=>{
        if(node.id===id)
        {
            return{
                ...node,
                name:newName
            }
        }
        if(node.children)
        {
            return {
                ...node,
                children:renameNode(node.children,id,newName)
            }
        }
        return node
    })
  }
  const handleSubmit = () => {
    if(formData.id)
    {
    setTree(prev => renameNode(prev, formData.id, formData.name))
   setOpenForm(false)
   return
    }
    else{
    if (formData.type === "folder") {
      let parentId;

      if (formData.level === "child") {
        parentId = formData.targetId;
      } else {
        parentId = formData.parentId;
      }

      const newNode = {
        parentId,
        id: Date.now(),
        name: formData.name,
        type: "folder",
        depth: formData.level === "child" ? formData.depth + 1 : formData.depth,
        children: [],
      };

      if (formData.level === "child") {
        setTree((prev) => insertNode(prev, parentId, newNode));
      } else {
        if (parentId === -1) {
          setTree((prev) => [...prev, newNode]);
        } else {
          setTree((prev) =>
            insertSameLevelNode(prev, formData.targetId, newNode),
          );
        }
      }
    } else {
      console.log("form", formData);
      // by default file is a child of folder so optns only as child
      // whr uh hve clicked is the parent
      let parentId;

      if (formData.level === "child") {
        parentId = formData.targetId;
      } else {
        parentId = formData.parentId;
      }
      const newFile = {
        parentId,
        id: Date.now(),
        name: formData.name,
        depth: formData.level === "child" ? formData.depth + 1 : formData.depth,
        type: "file",
        children: [],
      };
      setTree((prev) => handleFileRecursive(prev, newFile));
    }
    setOpenForm(false);
    }
  };

  // A, A.1, A.1.1, B,B.1 now delte A.1.1
  // form tree
  //         A.      b
  //     a.1       b.1
  // a.1.1
  // Binary Tree recursion:
  // dfs(node.left)
  // dfs(node.right)

  // JS Tree recursion:
  // for(child of node.children)
  //     recurse(child)
  const findNode = (nodes, nodeId) => {
  for (let node of nodes) {
    if (node.id === nodeId) return node;

    if (node.children) {
      const found = findNode(node.children, nodeId);
      if (found) return found;
    }
  }
  return null;
};
  const handleRecursive = (nodes, clickedNodeId) => {
    // any oprtn alwys strt frm root
    return nodes
      .filter((node) => node.id !==clickedNodeId)
      .map((node) => ({
        ...node,
        children: node.children
          ? handleRecursive(node.children, clickedNodeId)
          : [],
      }));
  };
  const handleDelete = (clickedNode) => {
    setTree((prev) => handleRecursive(prev, clickedNode.id));
  };
  const handleEdit =(fld)=>{
    console.log("edit",fld)
    setFormData({...fld})
    setOpenForm(true)
  }
  const searchTree=(nodes,query)=>{
    // return nodes.map((node)=>{
    //     if (node.name.toLowerCase().includes(query.toLowerCase())) {
    //     return node
    //   }
    //   if (node.children) {
    //       return { ...node, children: searchTree(node.children, query) }
    //   }
    //   return null // why without ds gve warng n nt abve
    // })
      return nodes
    .map((node) => {
    if (node.name.toLowerCase().includes(query.toLowerCase())) {
        return node
      }
      if (node.children) {
        const filteredChildren = searchTree(node.children, query)

        if (
          node.name.toLowerCase().includes(query.toLowerCase()) ||
          filteredChildren.length > 0
        ) {
          return { ...node, children: filteredChildren }
        }
      }
      return null
    })
    .filter(Boolean)
  }
  const filterTree=(nodes,filterType)=>{
return nodes
    .map((node) => {
    if (node.type===filterType) {

        console.log("heyy")
        return node
      }
      if (node.children) {
        console.log("ndex")
        const filteredChildren = filterTree(node.children, filterType)

        if (
          node.type===filterType ||
          filteredChildren.length > 0
        ) {
            console.log("cndtn")
          return { ...node, children: filteredChildren }
        }
      }
      return null
    })
    .filter(Boolean)
  }
  const [searchQuery,setSearchQuery] = useState('')
  const [filterType,setFilterType]= useState('all')
  const [draggedNode, setDraggedNode] = useState(null)

  const moveNode = (tree, nodeId, newParentId) => {

      // prevent dropping onto itself b again adding to b
  if (nodeId === newParentId) return tree;

  // a-b thr bt we shld nt be attchng a to b cz dat will crte infnte onr
//   if(isDescendant(tree, nodeId, newParentId)) return tree
  const nodeToMove = findNode(tree, nodeId);

  if (!nodeToMove) return tree;

  let updatedTree = handleRecursive(tree, nodeId);

  updatedTree = insertNode(updatedTree, newParentId, nodeToMove);

  return updatedTree;
};

const handleDragStart = (node) => {
  setDraggedNode(node)
}
const handleDrop = (targetNode) => {
  if (!draggedNode) return

  setTree(prev => moveNode(prev, draggedNode.id, targetNode.id))

  setDraggedNode(null)
}
  let processedTree = tree
  processedTree = useMemo(()=>{
let result = tree

  if (searchQuery) {
    result = searchTree(result, searchQuery)
  }

  if (filterType !== "all") {
    result = filterTree(result, filterType)
    console.log("fil res",result)
  }
  return result
  },[tree,searchQuery,filterType])
  console.log("tree", tree);
  console.log("prcsd",processedTree)
  return (
    <>
    <input type="search" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)}/>
    <select onChange={(e)=>setFilterType(e.target.value)}>
        <option value="all">All</option>
        <option value="file">File</option>
        <option value="folder">Folder</option>
    </select>
      {processedTree.map((fld) => (
        <>
          <div style={{ marginLeft: 20 * fld.depth }} key={fld.id}>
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
                <button
                  onClick={() => handleAdd(fld)}
                >
                  Add
                </button>
                <button
                  onClick={() => {
                    handleDelete(fld);
                  }}
                >
                  Delete
                </button>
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
          {fld.children && fld.children.length > 0 && (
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
      {openForm && (
        <form style={formStyles}>
          <div>
            Folder
            <input
              type="radio"
              name="create"
              checked={formData.type === "folder"}
              value={"folder"}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            />
            File
            <input
              type="radio"
              name="create"
              checked={formData.type === "file"}
              value={"file"}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            />
          </div>
          <div>
            Same level
            <input
              type="radio"
              name="level"
              checked={formData.level === "same"}
              value="same"
              onChange={(e) =>
                setFormData({ ...formData, level: e.target.value })
              }
            />
            Child level
            <input
              type="radio"
              name="level"
              checked={formData.level === "child"}
              value="child"
              onChange={(e) =>
                setFormData({ ...formData, level: e.target.value })
              }
            />
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <button type="button" onClick={handleSubmit}>
            Submit
          </button>
        </form>
      )}
    </>
  );
}
