import {Link} from "react-router-dom";
import {assets} from "../assets/assets.js";
import {useState} from "react";
const Login = () => {
    const [isCreateAccount, setIsCreateAccount] = useState(true);
    return (
        <div className="position-relative min-vh-100 d-flex justify-content-center align-items-center" style={{background: "linear-gradient(90deg, #6a5af9, #8268f9", border: "none"}}>
            <div style={{position: "absolute", top: "20px" , left:"30px", display: "flex", alignItems: "center"}}>
                <Link className="text-decoration-none gap-1 fw-bold  d-flex align-items-center" to="/">
                    <img src={assets.logo} width={32} height={32} alt=""/>
                    <span className="fw-bold text-dark fs-4">Authify</span>
                </Link>
            </div>

            <div className="card p-4" style={{maxWidth: "400px", width: "100%"}}>
                <h2 className="text-center mb-4">
                    {isCreateAccount ? "Create Account" : "Login"}
                </h2>
                <form action="">
                    {
                        isCreateAccount && (
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Full Name</label>
                                <input type="text" className="form-control" id="name" placeholder="Enter your full name" required />
                            </div>
                        )
                    }
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input type="email" className="form-control" id="email" placeholder="Enter your email address" required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" placeholder="Enter your password" required />
                    </div>
                    { !isCreateAccount && (
                        <div className="mb-3 d-flex align-items-center justify-content-between">
                            <Link to="/reset-password" className="text-decoration-none">Forgot password?</Link>
                        </div>
                    )}
                    <button type="submit" className="btn btn-primary w-100">{ isCreateAccount ? "Sign Up" : "Login"}</button>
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