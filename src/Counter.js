import React from "react";
import { useState } from "react";
import'./Counter.css';
const Counter=()=>{
    const [count,setCount]=useState(true);
    function change(){
        setCount(!count)
        console.log(count)
    }
    return(
        <div className="count">
            <h1>{count?"true":"false"}</h1>
            <div className={count?"box-whit":"box-dark"}>
            </div>
            <button onclick={change} className='btn-counter'></button>
        </div>
    )
}
export default Counter