import { useEffect, useState } from "react";
import { type VideoContract } from "../../contracts/video-contract";
import { type CategoriesContract } from "../../contracts/categories-contract";
import axios from "axios";
import { useFormik } from "formik";
import { useParams } from "react-router-dom";
import moment from "moment";

export function EditVideos() {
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

    const formik = useFormik({
        initialValues: {
            title: video.title,
            url: video.url,
            description: video.description,
            likes: video.likes,
            dislikes: video.dislikes,
            views: video.views,
            comments: video.comments,
            PostedDate: moment(video.postedDate).format('YYYY-MM-DD'),
            categoryId: video.categoryId
        },

        enableReinitialize: true,

        onSubmit: (videos) => {

            const formData = new FormData();

            formData.append("title", videos.title);
            formData.append("url", videos.url);
            formData.append("description", videos.description);
            formData.append("likes", videos.likes.toString());
            formData.append("d  islikes", videos.dislikes.toString());
            formData.append("views", videos.views.toString());
            formData.append("comments", videos.comments);
            formData.append("PostedDate", videos.PostedDate);
            formData.append("categoryId", videos.categoryId.toString());

            axios.put(
                `https://localhost:7220/api/Videos/${params.id}`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )
                .then(() => {
                    setmessage("Video Updated Successfully");
                })
                .catch((error) => {
                    console.log(error);
                    setmessage("Failed To Update Video");
                });
        }
    });


    useEffect(() => {
        LoadVideosbyid();
        category();
    }, [])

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

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Title</label>
                                    <input
                                        name="title"
                                        type="text" value={formik.values.title} onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter title"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">


                                    <label className="form-label">Video URL</label>
                                    <input
                                        name="url"
                                        type="text" value={formik.values.url} onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter video url"
                                    />
                                </div>
                            </div>



                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    name="description" value={formik.values.description}
                                    rows={3} onChange={formik.handleChange}
                                    className="form-control"
                                    placeholder="Enter description"
                                ></textarea>
                            </div>


                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Likes</label>
                                    <input
                                        name="likes" value={formik.values.likes}
                                        type="number" onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Dislikes</label>
                                    <input
                                        name="dislikes" value={formik.values.dislikes}
                                        type="number" onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-3">


                                    <label className="form-label">Views</label>
                                    <input
                                        name="views" value={formik.values.views}
                                        type="number" onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Comments</label>
                                    <textarea
                                        name="comments" value={formik.values.comments}
                                        rows={2} onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter comments"
                                    ></textarea>
                                </div>

                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Post Date</label>
                                        <input
                                            name="PostedDate"
                                            value={formik.values.PostedDate}
                                            type="date"
                                            onChange={formik.handleChange}
                                            className="form-control"
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Category</label>
                                        <select
                                            name="categoryId"
                                            className="form-select"
                                            onChange={formik.handleChange}
                                            value={formik.values.categoryId}
                                        >
                                            {
                                                categories?.map(item =>
                                                    <option
                                                        key={item.category_id}
                                                        value={item.category_id}
                                                    >
                                                        {item.categoryName}
                                                    </option>
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>

                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary">
                                        Save
                                    </button>

                                    <button type="reset" className="btn btn-secondary">
                                        Reset
                                    </button>
                                </div>
                                <div className="alert alert-success text-center fw-bold">
                                    {message}
                                </div>
                            </div>


                        </form>

                    </div>
                </div>
            </div >
        </div >
    </div >)
}