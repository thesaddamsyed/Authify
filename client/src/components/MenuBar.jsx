import {useNavigate} from "react-router-dom";
import {useContext, useEffect, useRef, useState} from "react";
import {AppContext} from "../context/AppContext.jsx";
import axios from "axios";
import {toast} from "react-toastify";

const MenuBar = () => {

    const navigate = useNavigate();
    const {userData, backendUrl, setIsLoggedIn, setUserData} = useContext(AppContext);

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutsite = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutsite);
        return () => {
            document.removeEventListener("mousedown", handleClickOutsite);
        }
    }, [])

    const handleLogout = async () => {
        try {
            axios.defaults.baseURL = backendUrl;
            axios.defaults.withCredentials = true;
            const response = await axios.post("/logout", {});
            if (response.status === 200) {
                setIsLoggedIn(false);
                setUserData(false);
                toast.success("Logout successful");
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }

    }

    const sendVerifyEmail = async () => {
        try {
            axios.defaults.withCredentials = true;
            const response = await axios.post(backendUrl + "/send-verification-otp");
            if (response.status === 200) {
                toast.success("OTP has been sent");
                navigate("/email-verify")
            } else {
                toast.error("Unable to send verification OTP");
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    }

    return (
        <nav className="navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
                <img src="/favicon.png" className="rounded-circle" width={32} height={32}  alt=""/>
                <span className="fw-bold fs-4 text-dark">Authify</span>
            </div>
            {
                userData ? (
                    <div className="position-relative" ref={dropdownRef}>
                        <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center" style={{
                            width: "40px",
                            height: "40px",
                            cursor: "pointer",
                            userSelect: "none",
                        }}
                             onClick={() => setDropdownOpen((prev) => !prev)}
                        >
                            {userData.name[0].toUpperCase()}
                        </div>
                        {
                            dropdownOpen && (
                                <div className="position-absolute p-2 shadow bg-white"
                                style={{
                                    top: "50px",
                                    right: "0px",
                                    zIndex: 9999,

                                }}>
                                    {!userData.isAccountVerified && (
                                        <div className="dropdown-item px-2 py-1" style={{cursor: "pointer"}} onClick={sendVerifyEmail}>Verify Email</div>
                                    )}
                                    <div className="dropdown-item py-1 px-2 text-danger" style={{cursor: "pointer"}} onClick={handleLogout}>Logout</div>
                                </div>
                            )
                        }
                    </div>
                ) : <>
                    <div className="btn btn-outline-dark rounded-pill px-3" onClick={() => navigate("/login")}>
                        Login <i className="bi bi-arrow-right ms-2"></i>
                    </div>
                </>
            }
        </nav>
    )
}

export default MenuBar;