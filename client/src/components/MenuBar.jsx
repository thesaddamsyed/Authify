import {useNavigate} from "react-router-dom";

const MenuBar = () => {

    const navigate = useNavigate();

    return (
        <nav className="navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-2">
                <img src="/favicon.png" className="rounded-circle" width={32} height={32}  alt=""/>
                <span className="fw-bold fs-4 text-dark">Authify</span>
            </div>
            <div className="btn btn-outline-dark rounded-pill px-3" onClick={() => navigate("/login")}>
                Login <i className="bi bi-arrow-right ms-2" ></i>
            </div>
        </nav>
    )
}

export default MenuBar;