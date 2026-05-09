import { useCallback } from "react";
import { useCookies } from "react-cookie"
import './user-dashboard.css'
import { Outlet, useNavigate } from "react-router-dom";
import UdayImage from "../../assets/UDAY_IMAGE.jpg"

export function UserDashboard()
{
const [cookie,setCookie,removeCookies]=useCookies(["username"])
let Navigate=useNavigate();
    const handleSignout=useCallback(()=>{
      removeCookies('username');
      Navigate('/login');
    },[cookie])
let username=cookie["username"];
const usernameupper =
  username.charAt(0).toUpperCase() + username.slice(1);
    return(
    <div className="container-fluid bg-light min-vh-100 p-0">

  {/* Header */}
  <div className="d-flex justify-content-between align-items-center bg-white shadow-sm border-bottom px-4 py-3">

    <h5 className="mb-0 fw-bold text-primary">
      List of Videos
    </h5>
    <div className="d-flex align-items-center gap-4">

  <span className="menu-item">
    <i className="bi bi-house-door me-2"></i>
    Home
  </span>

  <span className="menu-item">
    <i className="bi bi-journal-bookmark me-2"></i>
    Note Books
  </span>

  <span className="menu-item">
    <i className="bi bi-person-workspace me-2"></i>
    Interviews
  </span>

  <span className="menu-item">
    <i className="bi bi-gear me-2"></i>
    Settings
  </span>

</div>

    <div className="d-flex align-items-center gap-4">

      <i className="bi bi-bell fs-5"></i>

      <img
        src={UdayImage}
        className="rounded-circle border"
        alt="profile"
        width="40"
        height="40"
      />

      <button
        onClick={handleSignout}
        className="btn btn-outline-danger btn-sm"
      >
        <i className="bi bi-box-arrow-right"></i>
      </button>

    </div>
  </div>

  {/* Dashboard Content */}
  <div className="p-4">

    <h1 className="fw-bold text-primary mb-4">
      Hello,
      <span className="mx-2 text-dark">
        {usernameupper}
      </span>
    </h1>


   
    <div className="mt-4">
      <Outlet />
    </div>

  </div>
</div>)
}