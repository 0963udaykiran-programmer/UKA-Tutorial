import axios from "axios"
import './user-list.css'
import { useEffect, useState } from "react"
import { type UserContract } from "../../contracts/user-contract"

export function UserList()
{
    const  [User,setUser]=useState<UserContract[]>([])

    function LoadUser()
    {
        try{
        axios.get(`http://localhost/TSProject/api/User`)
        .then(response=>{
            console.log(response.data);
            setUser(response.data);
        })
    } catch(err)
    {
        console.error(err);
        alert("Something went wrong");
    }finally
    {
    }
    }


    useEffect(()=>{
    LoadUser();
    },[])

    return(<div className="container-fluid bg-light min-vh-100">
  <div className="p-3">
    <div className="card shadow border-0 custom-card">
      <div className="card-body">

        <table className="custom-table w-100">
          <thead>
            <tr>
              <th>S.No</th>
              <th>User Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {
              User.map((user, index) => (
                <tr key={user.userId}>
                  <td>{index + 1}</td>
                  <td>{user.userName}</td>
                  <td>{user.email}</td>
                </tr>
              ))
            }
          </tbody>
        </table>

        <div className="d-flex justify-content-end mt-3">
          <nav>
            <ul className="pagination">
              <li className="page-item">
                <a className="page-link">1</a>
              </li>

              <li className="page-item">
                <a className="page-link">2</a>
              </li>

              <li className="page-item">
                <a className="page-link">3</a>
              </li>
            </ul>
          </nav>
        </div>

      </div>
    </div>
  </div>
</div>)
}