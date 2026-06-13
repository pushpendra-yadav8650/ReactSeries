import React from 'react';

import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Collage from './New.jsx'

function MyApp(){
    return(
        <>
        <h1>This is a small funtion</h1>
        </>
    )
}
// const ReactElement={
//     type:"a",
//     props:{
//         http:"https://google.com",
//         target:"_blank"
//     },
//     childer:"Click to me Visit google "
// }
const  anotherElement =(
    <a href="https://google.com" target="_blank">Visit google</a>
)
const anotherUser = "Radha "
const ReactElement= React.createElement(
'a',
{href:'https://google.com', target:'_blank'},
'click me to visit google',
anotherElement,
anotherUser
)
ReactDOM.createRoot(document.getElementById('root')).render(

// MyApp()
// ReactElement
ReactElement

)
