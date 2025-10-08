import {Link, useNavigate} from "react-router-dom";
import {assets} from '../assets/assets.js'
import {useContext, useRef, useState} from "react";
import {AppContext} from "../context/AppContext.jsx";
import axios from "axios";
import {toast} from "react-toastify";

const ResetPassword = () => {


    const inputRef = useRef([]);
    const visibleRef = useRef(false);

    const [isVisible, setIsVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

    const {getUserData, isLoggedIn, userData, backendUrl} = useContext(AppContext);
    const navigate = useNavigate();

    axios.defaults.withCredentials = true;




    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/, "");
        e.target.value = value;
        if (value && index < 5) {
            inputRef.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index)  => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputRef.current[index - 1].focus();
        }
    }

    const handlePaste = (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData("text").slice(0, 6).split("");
        paste.forEach((digit, index) => {
            if (inputRef.current[index]) {
                inputRef.current[index].value = digit;
            }
        });

        const next = paste.length < 5 ? paste.length : 5;
        inputRef.current[next].focus();
    }


    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Enter Valid Email Address");
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post(backendUrl + "/send-reset-otp?email=" + email);
            if (response.status === 200) {
                setIsEmailSent(true);
                toast.success("OTP sent successfully.");
            } else {
                toast.error("Failed to send OTP");
            }
        } catch (error) {
            toast.error("something went wrong while sending OTP");
        } finally {
            setLoading(false);
        }
    }

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const otp = inputRef.current.map((input) => input.value).join("");
        if (otp.length !==6) {
            toast.error("Enter all 6 digits of the OTP");
            setLoading(false);
            return;
        } else {
            setOtp(otp);
            setIsOtpSubmitted(true);
        }

    }

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!newPassword) {
            toast.error("Password is required");
            return;
        }


        try {
            setLoading(true);
            if (isEmailSent && newPassword && isOtpSubmitted && otp) {
                const response = await axios.post(backendUrl + "/reset-password", {email, otp, newPassword});
                if (response.status === 200) {
                    toast.success("Password reset successfully.");
                    navigate("/login");
                } else {
                    toast.error("Failed to Reset Password");
                }
            } else {
                toast.error("requirements not met for reset");
            }

        } catch (e) {
            toast.error(e.message);
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="email-verify-container d-flex align-items-center justify-content-center position-relative vh-100"
        style={{
            background: "linear-gradient(90deg,rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 35%, rgba(0, 212, 255, 1) 100%)",
            border: "none"
        }}>
            <Link to="\" className="position-absolute d-flex align-items-center gap-2 text-decoration-none top-0 start-0 p-4" to="/">
                <img src={assets.whiteLogo} width={32} height={32} alt=""/>
                <span className="fw-semibold fs-4 text-light">Authify</span>
            </Link>

            {/*reset password card*/}


            {
                isOtpSubmitted && isEmailSent && (
                        <div className="rounded-4 p-5 text-center bg-white" style={{
                            width:"100%",
                            maxWidth:"500px",
                        }}>
                            <h4 className="mb-3 fs-2">
                                Reset Password
                            </h4>
                            <p className="mb-4">Enter New Password</p>
                            <form action="" >
                                <div className="mb-4 input-group bg-secondary bg-opacity-10 rounded-pill">
                                    <span className="input-group-text bg-transparent border-0 ps-4"><i
                                        className="bi bi-person-fill-lock"></i></span>
                                    <input className="form-control bg-transparent fs-6 rounded   ps-1 pe-4"
                                           placeholder="New password"
                                           style={{height:"50px",
                                           }}
                                           onChange={(e) => setNewPassword(e.target.value)}
                                           value={newPassword}
                                           required
                                           type={isVisible ? "text" : "password" }
                                           ref={visibleRef}
                                    />
                                    <span className="input-group-text bg-transparent border-0 pe-4" onClick={() => {setIsVisible((prev) => !prev)}}><i
                                        className={`bi ${!isVisible ? "bi-eye-fill" : "bi-eye-slash-fill"}`}></i></span>
                                </div>
                                <button className="btn btn-primary w-100 py-2" type="submit" onClick={handleResetPassword}>
                                    Submit
                                </button>

                            </form>
                        </div>
                )
            }

            {


                isEmailSent && !isOtpSubmitted && (

                        <div className="rounded-4 p-5 text-center bg-white" style={{
                            width:"100%",
                            maxWidth:"500px",
                        }}>
                            <h4 className="mb-3 fs-2">
                                Reset Password
                            </h4>
                            <p className="text-center mb-">
                                Enter the 6-digit code sent to your email address.
                            </p>

                            <div className="d-flex align-items-center justify-content-between gap-2 text-center text-white-50 mb-4">
                                {[...Array(6)].map((_, i) => (
                                    <input type="text"
                                           key={i}
                                           maxLength={1}
                                           className="form-control text-center fs-4 otp-input"
                                           ref={(el) => {inputRef.current[i] = el}}
                                           onChange={(e) => handleChange(e, i)}
                                           onKeyDown={(e) => handleKeyDown(e, i)}
                                           onPaste={(e) => handlePaste(e)}
                                    />
                                ))}
                            </div>


                            <button className="btn btn-primary w-100 py-2" type="submit" onClick={handleVerifyOtp}>
                                Submit
                            </button>

                        </div>

                    )
            }

            {

                !isEmailSent && !isOtpSubmitted &&
                (
                    <div className="rounded-4 p-5 text-center bg-white" style={{
                        width:"100%",
                        maxWidth:"500px",
                    }}>
                        <h4 className="mb-3 fs-2">
                            Reset Password
                        </h4>
                        <p className="mb-4">Enter your registered email address</p>
                        <form action="" >
                           <div className="mb-4 input-group bg-secondary bg-opacity-10 rounded-pill">
                                <span className="input-group-text bg-transparent border-0 ps-4"><i className="bi bi-envelope"></i></span>
                               <input type="email" className="form-control bg-transparent fs-6 rounded-end-pill ps-1 pe-4"
                                      placeholder="Enter email address"
                                      style={{height:"50px"}}
                                      onChange={(e) => setEmail(e.target.value)}
                                      value={email}
                                      required
                               />
                           </div>
                            <button className="btn btn-primary w-100 py-2" type="submit" onClick={handleSendOtp} >
                                Submit
                            </button>

                        </form>
                    </div>
                )
            }
        </div>
    )
}

export default ResetPassword;