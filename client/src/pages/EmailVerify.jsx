import {assets} from "../assets/assets.js";
import {Link, useNavigate} from "react-router-dom";
import {useContext, useEffect, useRef, useState} from "react";
import {AppContext} from "../context/AppContext.jsx";
import {toast} from "react-toastify";
import axios from "axios";

const EmailVerify = () => {

    const navigate = useNavigate();
    const inputRef = useRef([]);
    const [loading, setLoading] = useState(false);

    const {getUserData, userData, isLoggedIn, backendUrl} = useContext(AppContext);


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

    const handleOtp = async () => {
        const otp = inputRef.current.map((input) => input.value).join("");
        if (otp.length !==6) {
            toast.error("Enter all 6 digits of the OTP");
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post(backendUrl + "/verify-email", {otp});
            if (response.status === 200) {
                toast.success("Email verified successfully!");
                getUserData();
                navigate("/");
            } else {
                toast.error("Invalid OTP");
            }
        } catch (error) {
            toast.error("Failed to verify OTP. please try again");
        } finally {
            setLoading(false);
        }

    }


    useEffect(() => {
        console.log(userData);
        isLoggedIn && userData && userData.isAccountVerified && navigate("/");
    }, [isLoggedIn, userData]);


    return(
        <div className="email-verify-container position-relative d-flex align-items-center justify-content-center vh-100"
            style={{ background: "linear-gradient(90deg,rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 35%, rgba(0, 212, 255, 1) 100%)"}}
        >
            <Link className="text-decoration-none gap-2 position-absolute top-0 start-0 p-4 fw-bold  d-flex align-items-center" to="/" >
                <img src={assets.whiteLogo} width={32} height={32} alt=""/>
                <span className="fw-bold text-white fs-4">Authify</span>
            </Link>
            <div className="rounded-4 bg-white shadow p-5 " style={{
                width: "400px"
            }}>

                <h4 className="fw-bold mb-2 text-center">Email Verification</h4>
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

                <button className="btn btn-primary w-100 fw-semi-bold" disabled={loading} onClick={handleOtp}>
                    { loading ? "Verifying...." : "Verify Email"}
                </button>

            </div>
        </div>
    )
}
export default EmailVerify;