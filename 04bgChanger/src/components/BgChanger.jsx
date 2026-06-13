import { useState } from 'react'


function BgChanger({btnText}){
    
    
    return(
        <>
        <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full">
            {btnText}
        </button>
        </>
    )
}

export default BgChanger