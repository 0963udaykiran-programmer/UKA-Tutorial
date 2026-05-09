export interface RecipeContarct
{
    recipes:[{
        id:number;
        name:string;
        ingredients:string[];
        instructions:string[];
        tags:string[];
    }]
}