import { useEffect, useState } from "react"
import { type VideoContract } from "../../contracts/video-contract"
import axios from "axios";
import moment from "moment";
import './videos-list.css'
import type { CategoriesContract } from "../../contracts/categories-contract";
import { Link } from "react-router-dom";
export function VideoList() {
  const [videos, setvideos] = useState<VideoContract[]>([]);
  const [categories, setCategories] = useState<CategoriesContract[]>([]);


  function LoadCategoies() {
    axios.get('http://localhost/TSProject/api/Category')
      .then(response => {
        console.log(response.data);
        setCategories(response.data);
      })

  }

  function Loadvideos() {
    axios.get('http://localhost/TSProject/api/Videos')
      .then(response => {
        console.log(response.data);
        setvideos(response.data);
      })
  }
  const getcategoryname = (id: number) => {
    return categories.find(c => c.category_id === id)?.categoryName || "Unknown";
  };
  useEffect(() => {
    Loadvideos();
    LoadCategoies();
  }, [])

  return (<div className="container-fluid bg-light min-vh-100">
    <div className="p-3">
      <div className="card shadow border-0 custom-card">
        <div className="card-body">
          <Link to={'AddVideos'} className="btn btn-primary mb-2">Add Videos</Link>
          <table className="custom-table align-middle ">
            <thead>
              <tr>
                <th>Video Title</th>
                <th>Description</th>
                <th>Upload Date</th>
                <th>Likes</th>
                <th>Dislikes</th>
                <th>Views</th>
                <th>Comments</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {
                videos?.map(video =>
                  <tr key={video.videoId}>
                    <td>{video.title}</td>
                    <td>{video.description}</td>
                    <td>{moment(video.postedDate).format('DD/MM/YYYY')}</td>
                    <td>{video.likes}</td>
                    <td>{video.dislikes}</td>
                    <td>{video.views}</td>
                    <td>{video.comments}</td>
                    <td>{getcategoryname(video.categoryId)}</td>

                    <td>
                      <div className="d-flex gap-2">

                        <Link to={`video-view/${video.videoId}`}>  <button type="button" className="btn btn-primary">
                          <i className="bi bi-book-fill text-white"></i>
                        </button></Link>

                        <Link to={`editvideos/${video.videoId}`} className="btn btn-warning">
                          <i className="bi bi-pencil text-white"></i>
                        </Link>

                        <Link to={`deleteVideos/${video.videoId}`} className="btn btn-danger">
                          <i className="bi bi-trash text-white"></i>
                        </Link>

                      </div>
                    </td>
                  </tr>
                )
              }
            </tbody>
          </table>

          <div className="d-flex justify-content-end">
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