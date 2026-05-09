import { useEffect, useState } from "react"
import './categories.css'
import { type CategoriesContract } from "../../contracts/categories-contract"
import axios from "axios"
import { Link } from "react-router-dom"

export function CategoriesList() {
    const [category, setCategory] = useState<CategoriesContract[]>([])

    function LoadCategory() {
        axios.get('http://localhost/TSProject/api/Category')
            .then(response => {
                console.log(response.data);
                setCategory(response.data);
            })
    }
    useEffect(() => {
        LoadCategory();
    }, [])
    return (<div className="container-fluid bg-light min-vh-100">
    <div className="p-3">
        <div className="card shadow border-0 custom-card">
            <div className="card-body">
                <Link to={'/admindashboard/Add-categories'} className="btn btn-primary mb-2">Add Category</Link>
          <table className="custom-table align-middle "></table>
                <table className="align-middle custom-table">
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>Category ID</th>
                            <th>Categories</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            category?.map((categ, index) => (
                                <tr key={categ.category_id}>
                                    <td>{index + 1}</td>
                                    <td>{categ.category_id}</td>
                                    <td>{categ.categoryName}</td>

                                    <td>
                                        <i className="bi bi-pencil-square me-3 text-primary action-icon"></i>

                                        <i className="bi bi-trash-fill text-danger action-icon"></i>
                                    </td>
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