import axios from "axios"

import { useFormik } from "formik"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function AddCategory() {

    const navigate = useNavigate();

    const [message, setMessage] = useState("");



    const formik = useFormik({
        initialValues: {
            category_id: 0,
            categoryName: ''
        },
        onSubmit: async (Category) => {
            console.log(Category);


            try {
                const response = await axios.post(
                    `http://localhost/TSProject/api/Category`,
                    Category
                );

                console.log(response.data);
                if (response.data) {
                    setMessage("Inserted Successfully...");
                    setTimeout(() => {
                        navigate("/admindashboard/categories");
                    }, 2000);


                } else {
                    alert("Invalid inputs");
                }
            } catch (err) {
                console.error(err);
                alert("Something went wrong");
            } finally {

            }
        },
    })
    return (<div className="container-fluid">
        <div className="row justify-content-center">
            <div className="col-md-8 col-lg-9">
                <div className="card shadow">
                    <div className="card-header bg-primary text-white">
                        <h4 className="mb-0">Add Video</h4>
                    </div>
                    <div className="card-body">
                        <form onSubmit={formik.handleSubmit} >
                            <div className="row">
                                <input type='hidden' name="category_id" />
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Category</label>
                                    <input
                                        name="categoryName"
                                        type="text" onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter Category"
                                    />
                                </div>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-primary">
                                    Save
                                </button>


                                <Link to={'/admindashboard/categories'}> <button type="reset" className="btn btn-secondary">
                                    Reset
                                </button>
                                </Link>
                            </div>

            {
                message &&
                <div className="alert alert-success">
                    {message}
                </div>
            }
                        </form>
                    </div>
                </div>
            </div>
        </div >
    </div >)
}