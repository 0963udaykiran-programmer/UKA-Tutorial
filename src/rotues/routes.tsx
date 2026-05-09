import { createBrowserRouter } from "react-router-dom";
import App from "../App"
import { EditVideos } from "../components/videos/edit-video";
import { UserLoign } from "../components/user/user-login";
import { DeleteVideos } from "../components/videos/delete-video";
import {VideoList} from "../components/videos/videos-list"
import { AddCategory } from "../components/Categories/add-categories";
import {AdminDashboard} from '../components/admin/admin-dashboard'
import { UserList } from "../components/user/user-list";
import { CategoriesList } from "../components/Categories/categoriesList"
import { AddVideos } from "../components/videos/add-video";
import { UserDashboard } from "../components/user/user-dashboard";
import { VideoView } from "../components/videos/video-view";
import {UserVideosList} from "../components/user/user-videoslist"
const router=createBrowserRouter([
    {
    path:'/',
    element:<App/>,
    children:[{
        path:'login',
        element:'<AdminLogin/>'
    }]
},
{
    path:'admindashboard',
    element:<AdminDashboard/>,
    children:[
        {
           index: true, 
            element:<VideoList/>,
           
           
        },
        {
            path:'userlist',
            element:<UserList/>
        },
        {
            path:'videosList',
            element:<VideoList/>
        },
         {
            path:'categories',
            element:<CategoriesList/>
        },
        {
            path:'Add-categories',
            element:<AddCategory/>
        },
         {
            path:'AddVideos',
            element:<AddVideos/>
        }
        ,
         {
            path:'editVideos/:id',
            element:<EditVideos/>
        } ,
         {
            path:'deleteVideos/:id',
            element:< DeleteVideos/>
        },
        {
            path:'video-view/:id',
            element:<VideoView/>
        }
    ]
},
{
    path:'UserDashboard',
    element:<UserDashboard/>,
    children:[
        {
            index: true, 
            element:<UserVideosList/>,
        }
    ]
    

}
])
export default router;