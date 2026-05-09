import { useEffect, useState } from "react";
import { type VideoContract } from "../../contracts/video-contract";
import { type CategoriesContract } from "../../contracts/categories-contract";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import moment from "moment";

export function DeleteVideos(){
    let nativage=useNavigate();
       let params = useParams();
       const [video, setVideo] = useState<VideoContract>({
           videoId: 0,
           title: "",
           url: "",
           description: "",
           likes: 0,
           dislikes: 0,
           postedDate:new Date(),
           views: 0,
           comments: "",
           categoryId: 0
       }); const [loading, setLoading] = useState(false);
       const [message, setmessage] = useState<any>([]);
       const [categories, setcategories] = useState<CategoriesContract[]>([]);
   
       function LoadVideosbyid() {
           axios.get(`http://localhost/TSProject/api/Videos/${params.id}`)
               .then(response => {
                   setVideo(response.data);
               })
       }
       function category() {
           axios.get(`http://localhost/TSProject/api/Category`)
               .then(response => {
                   setcategories(response.data);

               })
             
       }

   useEffect(() => {
        LoadVideosbyid();
        category();
    }, [video])

function handleDelete()
{
    axios.delete(`https://localhost:7220/api/Videos/${params.id}`)
    .then(response=>{
        console.log(response.data);
    })
      nativage('/admindashboard');
}
    return( <div className="container-fluid">
        <div className="row justify-content-center">

            <div className="col-md-8 col-lg-9">

                <div className="card shadow">

                    <div className="card-header bg-danger text-white">
                        <h4 className="mb-0">Delete Video</h4>
                    </div>

                    <div className="card-body">
                    <dl>
                        <dt>Title</dt>
                        <dd>{video.title}</dd>
                          <dt>URL</dt>
                        <dd>{video.url}</dd>
                          <dt>Title</dt>
                        <dd><span className="bi bi-info-circle-fill"></span>{video.description}</dd>
                          <dt>Title</dt>
                        <dd><span className="bi bi-hand-thumbs-up-fill"></span>{video.likes}</dd>
                          <dt>DisLikes</dt>
                        <dd><span className="bi bi-hand-thumbs-down-fill"></span>{video.dislikes}</dd>
                          <dt>Views</dt>
                        <dd>{video.views}</dd>
                          <dt>Comments</dt>
                        <dd>{video.comments}</dd>
                           <dt>Post Date</dt>
                        <dd>{moment(video.postedDate).format('yyyy/MM/DD')}</dd>
                    </dl>
                   <div className="fw-bold fs-5">Are you sure?
                   </div>
                   <div className="mt-4"></div>
                    <button type="submit" onClick={handleDelete} className="btn btn-danger mx-2" >Delete</button>
                   <Link to={'/admindashboard'} className="btn btn-warning">Cancel</Link>
                    </div>
                </div>
            </div >
        </div >
    </div >)
}