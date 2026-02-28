import React from "react";
import'./Login.css';
const Login=()=>{
    return(
        <div>
            <h2>Welcome to the webpage</h2>
            <p>singn in to the account</p>
            <p className='email'>Email</p>
            <input type='email'placeholder="Jiraya@gmail.com"className="box"/>
            <p className="name">Password</p>
            <input type='password'placeholder="Enter your pasword" mnlenght="6" className="box"/>
            <div className="nn">
                <a href="#" className="avs">Forget password?</a>
                
                <button className="bb">Login</button>
            </div>


        </div>
    )
}
export default Login