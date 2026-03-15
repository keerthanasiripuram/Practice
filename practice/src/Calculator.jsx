import { useState } from "react"
// INSTEAD OF EVAL USE STACK BASED PARSER
// "33-10*2"
// function precedence(op){
//   if(op === '+' || op === '-') return 1
//   if(op === '*' || op === '/') return 2
//   return 0
// }
// function applyOp(a,b,op){
//   if(op === '+') return a + b
//   if(op === '-') return a - b
//   if(op === '*') return a * b
//   if(op === '/') return a / b
// }
// function evaluate(exp){

//   const values = []
//   const ops = []

//   for(let i=0;i<exp.length;i++){

//     const ch = exp[i]

//     if(!isNaN(ch)){   // number
//       let num = ''
//       while(i < exp.length && !isNaN(exp[i])){
//         num += exp[i] 
//         i++ // DS IS FR PSHNG 33 AS NUM BUT NT 3,3
//       }
//       values.push(Number(num))
//       i--
//     }

//     else{  // operator

//       while(
//         ops.length &&
//         precedence(ops[ops.length-1]) >= precedence(ch)
//       ){

//         const b = values.pop()
//         const a = values.pop()
//         const op = ops.pop()

//         values.push(applyOp(a,b,op))
//       }

//       ops.push(ch)
//     }
//   }

//   while(ops.length){
//     const b = values.pop()
//     const a = values.pop()
//     const op = ops.pop()
//     values.push(applyOp(a,b,op))
//   }

//   return values[0]
// }
//EDGE CASES TO COVER WITH EVAL:
//2++3
//divisn by zero
//leading zero
//decimal values
export function Calculator()
{
    const buttons = [7 , 8, 9, '/', 4,5,6,'*',1,2,3,'-',0, 'C','=','+']
    const [result,setResult]=useState(0)
    const [inputValue,setInputValue]=useState('')
    const handleAction=(val)=>{
        if(val==='C')
        {
            setResult(0)
            setInputValue('')
        }
        else if(val!=='=')
        {
        setInputValue((prev)=>prev+val)
        }
        else{
            //perfrm calctn
            //[2,+,3]
            //[3,3,-,1,0]
            const cleanExpression = inputValue.replace(/\b0+(\d)/g, '$1')
    const ans = eval(cleanExpression)
    if(ans=="Infinity")
    {
        setResult("Cannot divide by 0")
    }
    else
    {
    setResult(ans)
    }
    }
    }
    return(
        <div style={{width:"300px",display:"flex",flexDirection:"column"}}>
        <input type="text" value={inputValue}/>
        <input type="text" value={result}/>
        <div style={{width:'300px',display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'5px',border:'2px solid red'}}>
        {buttons.map((btn,index)=>(
            <button key={index} onClick={()=>handleAction(btn)}>{btn}</button>
        ))}
        </div>
        </div>
    )
}