export interface VideoContract
{
    videoId:number;
    title:string;
    url:string;
    description:string;
    likes:number;
    dislikes:number;
    postedDate:Date;
    views:number;
    comments:string;
    categoryId:number;
}