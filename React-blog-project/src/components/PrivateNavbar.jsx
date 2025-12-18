import {NavLink} from "react-router-dom";
import { toast } from "react-toastify";

const PrivateNavbar = () => {


    const handleLogout = () => {
        window.localStorage.removeItem("blogData");
        toast.success("Logged out successfully", {
          position: "top-right",
          autoClose: 1000,
        });
        setTimeout(() => {
            window.location.href = "/login";
        }, 1000);
    };

    return(
        <nav className="primary-link">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/posts">Posts</NavLink>
            <NavLink to="/profile">Profile</NavLink>
            <NavLink to="/setting">Setting</NavLink>
            <NavLink to="/login" onClick={handleLogout}>Logout</NavLink>
        </nav>
    );
};

export default PrivateNavbar;