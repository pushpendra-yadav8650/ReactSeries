import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

 let [counter, setCounter]=useState(15)
//  let counter = 12;

 const addValue =()=>{
  console.log("clicked vlaue ",counter)
  // counter = counter +1;
    setCounter(counter +1) // add the value 
 }
 const removeValue =()=>{
  if(counter>0){
  setCounter(counter-1) //remove the value
  console.log("Removed value ", counter)
  }
 }
  return (
    <>
      <h1>Pushpendra yadav</h1>
     <h2>Counter vlaue : {counter}</h2>
     <button onClick={addValue}>Add Value</button> <br /><br />
     <button onClick={removeValue}>Remove Value</button>
     <p>footer : {counter}</p>
    </>
  )
}

export default App
