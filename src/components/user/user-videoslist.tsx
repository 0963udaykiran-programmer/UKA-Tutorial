import { useEffect, useState } from "react"
import { type VideoContract } from "../../contracts/video-contract"
import axios from "axios";
import moment from "moment";
import { type CategoriesContract } from "../../contracts/categories-contract";
export function UserVideosList() {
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

    return (<div className="container-fuild">
        <div className="card shadow mt-5 border-0">
            <div className="card-body">
                <h4 className="mb-3">UKA Tutorial Videos</h4>
                <div className="d-flex flex-row flex-wrap overflow-auto" style={{ height: '500px' }}>
                    {
                        videos?.map(video =>
                            <div className="card m-2 p-2" key={video.videoId} style={{ width: '400px' }}>
                                <iframe className="w-100 rounded"
                                    height="250"
                                    src={`https://www.youtube.com/embed/${video.url
                                        .split('v=')[1]
                                        ?.split('&')[0]}`}
                                    title={video.title}
                                    allowFullScreen></iframe>
                                <div className="card-header overflow-auto" style={{ height: '50px' }}>
                                    {video.title}
                                </div>
                                <div className="card-body">
                                   <span className="fw-bold">Description</span> <div>{video.description}</div>
                                    <ul>
                                        <li>{video.likes}</li>
                                        <li>{video.dislikes}</li>
                                        <li>{video.views}</li>
                                        <li>{video.comments}</li>
                                        <li>{moment(video.postedDate).format('DD/MM/YYYY')}</li>
                                        <li>{getcategoryname(video.categoryId)}</li>
                                    </ul>
                                </div>
                            </div>
                        )
                    }
                </div>

            </div>
        </div>
    </div>)
}