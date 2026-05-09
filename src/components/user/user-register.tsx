import { useState } from "react";
import { type UserContract } from "../../contracts/user-contract";
import { useFormik } from "formik";
import axios from "axios";
export function UserRegister()
{
    const [user,setUser]=useState<UserContract>()
 const [loading, setLoading] = useState(false);
 const[message,setmessage]=useState();



    const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
      email:""
    },
    onSubmit: async (user) => {
        console.log(user);
      setLoading(true); 

      try {
        const response = await axios.post(
          `http://localhost/TSProject/api/User`,
          user
        );

        console.log(response.data);
        if (response.data) {
        setmessage(response.data.message);

        } else {
          alert("Invalid inputs");
        }
      } catch (err) {
        console.error(err);
        alert("Something went wrong");
      } finally {
        setLoading(false); 
      }
    },
  });

    return(
    <form onSubmit={formik.handleSubmit}>
        <div className="modal-header">
        <h4>New User Register</h4>
      </div>
      <div className="modal-body">
  <label className="form-label">User Name</label>
            <input  onChange={formik.handleChange} type="text" className="form-control" name="userName" />
            <label className="form-label">Password</label>
            <input onChange={formik.handleChange} type="password" className="form-control" name="password" />
              <label className="form-label">Email</label>
            <input onChange={formik.handleChange} type="email" className="form-control" name="email" />
      </div>
      <div className="modal-footer">
        <button typeof="sumbit" data-bs-dismiss="modal" className="btn btn-primary">Add</button>
        <button type="reset" data-bs-dismiss="modal" className="btn btn-bg-warning">Cancel</button>
<div className="text-primary" >{message}</div>
      </div>
          
          
        </form>
        )
}