import React, { useContext, useState } from "react";
import './Login-pop.css'
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../context/storecontext";
import axios from "axios";


const Login = ({setShowLogin}) => {

    const {url,setToken} = useContext(StoreContext);

    const [currentState, setCurrentState] = useState("Login")
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    const onChangeHandler = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setData(data => ({...data, [name]: value}))
    }

    const OnLogin =  async (e) => {
        e.preventDefault()
        try {
            let newUrl = url;
            if (currentState==="Login"){
                newUrl += "/app/user/login"
            }
            else{
                newUrl += "/app/user/signup"
            }

            const response = await axios.post(newUrl, data); 
            // console.log("SIGNUP RESPONSE:", response.data);


            if (response.data?.success){
                setToken(response.data.token);
                localStorage.setItem("token", response.data.token);
                setShowLogin(false);
            }
            else{
                alert(response.data?.message || "Login failed");
            }

        } catch (error) {
            console.error("Auth request failed", error);
            alert(error.response?.data?.message || "Request failed. Please try again.");
        }
    }

// useEffect(() => {
//     console.log('data changed' , data);
// }, [data])



    return (
        <div className="login-popup">
            <form onSubmit={OnLogin} action="" className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currentState}</h2>
                    <img onClick={() =>setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="login-popup-inputs">
                    {currentState==="Login"?<></>: <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder="Your name" required></input>}
                    <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder="Your email" required/>
                    <input name="password" onChange={onChangeHandler} value={data.password} type="password" placeholder="Password" required/>
                </div>
                <button type="submit">{currentState==="Sign up"?"Create account":"Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, i agree to the terms of use & privacy policy.</p>
                </div>
                {currentState==="Login"
                ?<p>Create a new account? <span onClick={()=>setCurrentState("Sign up")}>Click here</span></p>
                 : <p>Already have an account? <span onClick={()=>setCurrentState("Login")}>Login here</span></p>
                }

            </form>
        </div>
    )
}

export default Login;