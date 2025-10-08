import {assets} from "../assets/assets.js";
import {useContext} from "react";
import {AppContext} from "../context/AppContext.jsx";

const Header = () => {

    const {userData} =useContext(AppContext);

    return (
        <div className="text-center d-flex flex-column align-items-center justify-content-center px-3 py-5" style={{minHeight: "80vh"}}>
            <img src={assets.header} width={120} className="mb-4" alt="Header"/>

            <h5 className="fw-semibold">
                Hey {userData ? userData.name : "Developer"} <span role="img" aria-label="wave">👋</span>
            </h5>

            <h1 className="fw-bold display-3 mb-3">Welcome to our product</h1>

            <p className="fs-5 mb-3 text-muted" style={{maxWidth:"500px"}}>
                Let's start a quick product tour and you can setup authentication in no time!
            </p>

            <button className="btn btn-outline-dark rounded-pill px-4 py-2">Get Started</button>

        </div>
    )
}

export default Header;