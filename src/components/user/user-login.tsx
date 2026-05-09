import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { UserRegister } from "./user-register";

export function UserLoign()
{
  const [cookies, setCookie, removeCookie] = useCookies(["username"]);
    let navigate=useNavigate();
 const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
    onSubmit: async (user) => {
      setLoading(true); 

      try {
        const response = await axios.post(
          `http://localhost/TSProject/api/User/Login`,
          user
        );

        console.log(response.data);

        if (response.data) {
          console.log(response.data);
          setCookie("username", response.data.userID);
          navigate("/UserDashboard");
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
return(<div className="container-fluid">
        <form onSubmit={formik.handleSubmit}>
            <label className="form-label">User Name</label>
            <input onChange={formik.handleChange} className="form-control" name="userName" />
            <label className="form-label">Password</label>
            <input onChange={formik.handleChange} type='password' className="form-control" name="password" />
         
            <button type="submit" className="btn btn-success w-100 mt-3">
                Login
            </button>
             <div className="mt-3 d-flex justify-content-end">
           <button type="button"  className="btn justify-content-xl-end" data-bs-target="#newRegister" data-bs-toggle="modal" >New User? Register</button>
          </div>
        </form>
<div className="modal fade" id="newRegister">
  <div className="modal-dialog">
    <div className="modal-content">
     <UserRegister/>
    </div>
  </div>
</div>

    </div>)
}