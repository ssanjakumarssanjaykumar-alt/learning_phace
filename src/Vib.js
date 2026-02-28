import React from "react";
import './vib.css'
const Vib=(props)=>{
    console.log(props)
    return(
        <div className='counter'>
         <h1></h1>
         <h2>{props.test.roll}</h2>
         </>
    )
}
export default Vib;