import {Link} from "react-router-dom";
import {assets} from "../assets/assets.js";
import {useState} from "react";
import axios from "axios";
import { useContext } from "react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext.jsx";
import { useNavigate } from "react-router-dom";





const Login = () => {
    const [isCreateAccount, setIsCreateAccount] = useState(false);
    const [name, setName]  = useState("");
    const [email, setEmail]  = useState("");
    const [password, setPassword]  = useState("");
    const [loading, setLoading]  = useState(false);


    const {backendUrl, setIsLoggedIn, getUserData} = useContext(AppContext);
    const navigate = useNavigate();


    const onSubmitHandler = async (e) => {
        e.preventDefault();
        axios.defaults.withCredentials = true;
        setLoading(true);

        try {
            if (isCreateAccount) {

                const response = await axios.post(`${backendUrl}/register`, {
                    name, email, password
                });

                if(response.status == 201) {
                    navigate("/login");
                    toast.success("Account created successfully");
                } else{
                    toast.error("Email already exists");
                }

            } else {
                const response = await axios.post(`${backendUrl}/login`, {
                    email, password
                });
                if(response.status == 200) {
                    setIsLoggedIn(true);
                    getUserData(response.data);
                    navigate("/");
                    toast.success("Login successfully");
                } else {
                    toast.error("Invalid credentials");
                }
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }  finally{
            setLoading(false);
        } 
    }



    return (
        <div className="position-relative min-vh-100 d-flex justify-content-center align-items-center" style={{background: "linear-gradient(90deg, #6a5af9, #8268f9", border: "none"}}>
            <div style={{position: "absolute", top: "20px" , left:"30px", display: "flex", alignItems: "center"}}>
                <Link className="text-decoration-none gap-1 fw-bold  d-flex align-items-center" to="/">
                    <img src={assets.logo} width={32} height={32} alt=""/>
                    <span className="fw-bold text-dark fs-4">Authify</span>
                </Link>
            </div>

            <div className="card p-4 mt-4" style={{maxWidth: "400px", width: "100%", boxShadow: "0 0 10px rgba(0,0,0,0.1)"}}>
                <h2 className="text-center mb-4">
                    {isCreateAccount ? "Create Account" : "Login"}
                </h2>
                <form onSubmit={onSubmitHandler}>
                    {
                        isCreateAccount && (
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Full Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Enter your full name" required value={name} onChange={(e) => {setName(e.target.value)}} />
                            </div>
                        )
                    }
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter your email address" required value={email} onChange={(e) => {setEmail(e.target.value)}}/>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" placeholder="Enter your password" required value={password} onChange={(e) => {setPassword(e.target.value)}} />
                    </div>
                    { !isCreateAccount && (
                        <div className="mb-3 d-flex align-items-center justify-content-between">
                            <Link to="/reset-password" className="text-decoration-none">Forgot password?</Link>
                        </div>
                    )}
                    <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                        {loading ? "Loading..." : isCreateAccount ? "Sign Up" : "Login"}
                    </button>
                </form>
                <div className="mt-3 text-center">
                    <>
                        {isCreateAccount ? "Already have an account?" : "don't have an account?"} <span className="text-decoration-underline text-primary ms-1" onClick={() => {setIsCreateAccount(!isCreateAccount)}} style={{cursor: "pointer"}}>click here</span>
                    </>
                </div>

            </div>
        </div>
    )
}

export default Login;