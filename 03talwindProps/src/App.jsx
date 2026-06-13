 import React from "react";
import './App.css'
 import Card from "./componets/card";

 function App(){

  // let myObj={
  //   username :"Pushpendra",
  //   age:21
  // }
  // let newarr =[1,2,3,4]
  return (
    <>
    <Card username="Pushpendra" btnText="Clicke me"  />
    <Card username="Radha"/>
    <Card/>
    </>
  )
 }
 export default App