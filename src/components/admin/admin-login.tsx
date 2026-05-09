import axios from "axios"
import { useFormik } from "formik"
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export function AdminLogin() {

    const [cookies, setCookie, removeCookie] = useCookies(["adminid"]);
    let navigate=useNavigate();
 const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      admin_id: "",
      password: "",
    },
    onSubmit: async (admin) => {
      setLoading(true); 

      try {
        const response = await axios.post(
          `http://localhost/TSProject/api/Admin`,
          admin
        );

        console.log(response.data);

        if (response.data) {
          setCookie("adminid", response.data.adminId);
          navigate("/admindashboard");
        } else {
          alert("Invalid credentials");
        }
      } catch (err) {
        console.error(err);
        alert("Something went wrong");
      } finally {
        setLoading(false); 
      }
    },
  });
   return (<div className="container-fluid">
        <form onSubmit={formik.handleSubmit}>
            <label className="form-label">User Name</label>
            <input onChange={formik.handleChange} className="form-control" name="adminId" />
            <label className="form-label">Password</label>
            <input onChange={formik.handleChange} type='password' className="form-control" name="password" />
            <button type="submit" className="btn btn-success w-100 mt-3">
                Login
            </button>
        </form>
    </div>)
}