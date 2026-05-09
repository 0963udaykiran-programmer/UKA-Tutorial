import axios from "axios"
import { type CategoriesContract } from "../../contracts/categories-contract";
import { type VideoContract } from "../../contracts/video-contract";
import { useFormik } from "formik"
import { useEffect, useState } from "react";

export function AddVideos() {

    const[videos,setVideos]=useState<VideoContract[]>([])
      const [categories, setCategories] = useState<CategoriesContract[]>([]);
    
     const [loading, setLoading] = useState(false);
     const[message,setmessage]=useState();
     function LoadCategoies() {
    axios.get('http://localhost/TSProject/api/Category')
      .then(response => {
        console.log(response.data);
        setCategories(response.data);
      })

  }
   useEffect(()=>{
    LoadCategoies();
  },[])

    const formik = useFormik({
        initialValues: {
            title: "",
            url: "",
            description: "",
            likes: 0,
            dislikes: 0,
            views: 0,
            comments: "",
            postedDate:new Date(),
            categoryId: 0
        },
        onSubmit: async (video) => {
        console.log(video);
      setLoading(true); 
           try{
           const response = await  axios.post(`http://localhost/TSProject/api/Videos`, video);
            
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
                                        type="text"  onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter title"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">


                                    <label className="form-label">Video URL</label>
                                    <input
                                        name="url"
                                        type="text"  onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter video url"
                                    />
                                </div>
                            </div>



                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    name="description"
                                    rows={3}  onChange={formik.handleChange}
                                    className="form-control"
                                    placeholder="Enter description"
                                ></textarea>
                            </div>


                            <div className="row">

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Likes</label>
                                    <input
                                        name="likes"
                                        type="number"  onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Dislikes</label>
                                    <input
                                        name="dislikes"
                                        type="number"  onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-3">


                                    <label className="form-label">Views</label>
                                    <input
                                        name="views"
                                        type="number"  onChange={formik.handleChange}
                                        className="form-control"
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Comments</label>
                                    <textarea
                                        name="comments"
                                        rows={2}  onChange={formik.handleChange}
                                        className="form-control"
                                        placeholder="Enter comments"
                                    ></textarea>
                                </div>

                                <div className="row">

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Post Date</label>
                                        <input
                                            name="postedDate"
                                            type="date"  onChange={formik.handleChange}
                                            className="form-control"
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Category</label>
                                      <select onChange={formik.handleChange} value={formik.values.categoryId} className="form-select" name="categoryId">
                                        {
                                            categories?.map(ctgy=><option value={ctgy.category_id} key={ctgy.category_id}>
                                                {ctgy.categoryName}</option>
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