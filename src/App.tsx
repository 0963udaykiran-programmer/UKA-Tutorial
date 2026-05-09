import '../src/App.css'
import { AdminLogin } from './components/admin/admin-login'
import { UserLoign } from './components/user/user-login'
function App() {

  return (
    <>
   <div className="container-fluid login-page">

  <div className="row min-vh-100 align-items-center">

    {/* Left Section */}
    <div className="col-lg-6 px-5 text-center text-lg-start">

      <h1 className="display-4 fw-bold mb-4">
        Start your journey to becoming a
        <span className="text-primary d-block mt-2">
          Full-Stack Developer
        </span>
      </h1>

      <p className="lead text-muted mb-4">
        Learn React, Angular, .NET Core Web API, SQL, and modern
        full-stack technologies from beginner to advanced level.
      </p>

      <div className="d-flex gap-4 justify-content-center justify-content-lg-start">

        <div className="feature-box">
          <i className="bi bi-laptop fs-2 text-primary"></i>
          <p className="mt-2 mb-0">Live Projects</p>
        </div>

        <div className="feature-box">
          <i className="bi bi-camera-video fs-2 text-success"></i>
          <p className="mt-2 mb-0">Video Tutorials</p>
        </div>

        <div className="feature-box">
          <i className="bi bi-award fs-2 text-warning"></i>
          <p className="mt-2 mb-0">Interview Prep</p>
        </div>

      </div>

    </div>

    {/* Right Section */}
    <div className="col-lg-6 px-4">

      <div className="card border-0 shadow-lg login-card">

        <div className="card-body p-4">

          <h3 className="text-center fw-bold mb-4">
            UKA Tutorial
          </h3>

          {/* Tabs */}
          <ul className="nav nav-pills nav-fill mb-4">

            <li className="nav-item">
              <a
                href="#adminlogin"
                data-bs-toggle="tab"
                className="nav-link active"
              >
                <i className="bi bi-person-lock me-2"></i>
                Admin Login
              </a>
            </li>

            <li className="nav-item">
              <a
                href="#studentlogin"
                data-bs-toggle="tab"
                className="nav-link"
              >
                <i className="bi bi-mortarboard me-2"></i>
                Student Login
              </a>
            </li>

          </ul>

          {/* Tab Content */}
          <div className="tab-content">

            <div
              className="tab-pane fade show active"
              id="adminlogin"
            >
              <AdminLogin />
            </div>

            <div
              className="tab-pane fade"
              id="studentlogin"
            >
              <UserLoign />
            </div>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>
      </>
      )
}

      export default App
