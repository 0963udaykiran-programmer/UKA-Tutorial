import { useCallback } from "react"
import UdayImage from "../../assets/UDAY_IMAGE.jpg";
import './admin-dashbord.css'
import { useCookies } from "react-cookie"
import { Link, Outlet, useNavigate } from "react-router-dom"

export function AdminDashboard() {

  const [cookie, setCookie, removeCookies] = useCookies(["adminid"])
  let Navigate = useNavigate();
  const handleSignout = useCallback(() => {
    removeCookies('adminid');
    Navigate('/login');
  }, [cookie])

  return (<div className="d-flex admin-layout">

  {/* Sidebar */}
  <aside className="sidebar p-4">

    {/* Logo */}
    <div className="mb-4">
      <h4 className="fw-bold text-primary">
        <i className="bi bi-mortarboard-fill me-2"></i>
        UKA Tutorial
      </h4>

      <p className="text-light small mb-0">
        Academic Admin Panel
      </p>
    </div>

    {/* Admin Info */}
    <div className="admin-profile mb-4 p-3 rounded">

      <div className="d-flex align-items-center gap-3">

        <img
          src={UdayImage}
          alt="profile"
          className="rounded-circle border"
          width="50"
          height="50"
        />

        <div>
          <h6 className="mb-0">
            Academic Admin
          </h6>

          <small className="text-secondary">
            The Expert Mentor
          </small>
        </div>

      </div>

    </div>

    {/* Menu */}
    <ul className="nav flex-column gap-2 sidebar-menu">

      <li className="nav-item">
        <Link to="" className="nav-link active-menu">
          <i className="bi bi-speedometer2 me-2"></i>
          Dashboard
        </Link>
      </li>

      <li className="nav-item">
        <Link to="" className="nav-link">
          <i className="bi bi-collection-play me-2"></i>
          Video Library
        </Link>
      </li>

      <li className="nav-item">
        <Link to="userlist" className="nav-link">
          <i className="bi bi-people me-2"></i>
          Students
        </Link>
      </li>

      <li className="nav-item">
        <Link to="categories" className="nav-link">
          <i className="bi bi-grid me-2"></i>
          Categories
        </Link>
      </li>

      <li className="nav-item">
        <Link to="settings" className="nav-link">
          <i className="bi bi-gear me-2"></i>
          Settings
        </Link>
      </li>

    </ul>

  </aside>

  {/* Main Content */}
  <main className="flex-grow-1 main-content">

    {/* Header */}
    <div className="top-header d-flex justify-content-between align-items-center px-4 py-3">

      <div>
        <h4 className="mb-0 fw-bold">
          List of Videos
        </h4>
      </div>

      <div className="d-flex align-items-center gap-4">

        <div className="position-relative">
          <i className="bi bi-bell fs-5"></i>

          <span className="notification-badge">
            3
          </span>
        </div>

        <div className="d-flex align-items-center gap-2">

          <img
            src={UdayImage}
            className="rounded-circle border"
            alt="profile"
            width="40"
            height="40"
          />

          <span className="fw-semibold">
            {cookie["adminid"]}
          </span>

        </div>

        <button
          onClick={handleSignout}
          className="btn btn-outline-danger btn-sm"
        >
          <i className="bi bi-box-arrow-right"></i>
        </button>

      </div>

    </div>

    {/* Search Section */}
    <div className="px-4 py-3 bg-white border-bottom">

      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

        <input
          type="text"
          className="form-control search-box"
          placeholder="Search by video title..."
        />

        <h5 className="mb-0">
          Welcome Back
          <span className="text-primary ms-2">
            {cookie["adminid"]}
          </span>
        </h5>

      </div>

    </div>

    {/* Outlet Content */}
    <section className="p-4">
      <Outlet />
    </section>

  </main>

</div>)
}