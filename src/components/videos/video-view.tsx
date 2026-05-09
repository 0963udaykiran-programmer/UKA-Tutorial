import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import { useParams } from "react-router-dom";
import type { VideoContract } from "../../contracts/video-contract";
export function VideoView(){


     let params = useParams();
     const[videos,setVideos]=useState<VideoContract[]>([])
     function Loadvideobyid()
     {
        axios.get(`http://localhost/TSProject/api/Videos/${params.id}`)
        .then(respose=>{
            console.log([respose.data])
            setVideos([respose.data]);
        })
     }
     useEffect(()=>{
        Loadvideobyid();
     },[])
    return(<div className="container-fluid mt-5">
  <div className="row g-4 justify-content-center">
    
    {videos?.map(video => (
      
      <div className="col-lg-10" key={video.videoId}>
        
        <div className="card shadow border-0 p-3">
          
          <div className="row align-items-center">
            
            {/* Video Section */}
            <div className="col-md-7">
              <iframe
                className="w-100 rounded"
                height="350"
                src={`https://www.youtube.com/embed/${video.url
                  .split('v=')[1]
                  ?.split('&')[0]}`}
                title={video.title}
                allowFullScreen
              ></iframe>
            </div>

            {/* Details Section */}
            <div className="col-md-5 mt-3 mt-md-0">
              
              <h3 className="fw-bold mb-3 text-primary">
                {video.title}
              </h3>

              <p>
                <strong>Description:</strong><br />
                {video.description}
              </p>

              <div className="d-flex gap-4 mb-2">
                <span>👍 {video.likes}</span>
                <span>👎 {video.dislikes}</span>
              </div>

              <div className="d-flex gap-4 mb-2">
                <span>👁️ {video.views} Views</span>
              </div>

              <p>
                <strong>Comments:</strong><br />
                {video.comments}
              </p>

              <p className="text-muted">
                Posted:
                {" "}
                {moment(video.postedDate).format('DD/MM/YYYY')}
              </p>

            </div>

          </div>

        </div>

      </div>

    ))}

  </div>
</div>)
}