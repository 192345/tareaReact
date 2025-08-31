import { useState } from 'react'
function App() {
    const [LR, setLetter] = useState("")
    const handleLetras=(letter)=>{
    if(letter==="Left"){
      setLetter(LR+"L")
    }else if(letter==="Right"){
      setLetter(LR+"R")
    }else if(letter=="Reset"){
      setLetter("")
    }
  }
  return <>
    <p>{LR}</p>
    <button onClick={()=>handleLetras("Left")}>Left</button>
    <button onClick={()=>handleLetras("Reset")}>Reset</button>
    <button onClick={()=>handleLetras("Right")}>Right</button>
  </>
}

export default App

