import axios from "axios";
import { type RecipeContarct } from "../contracts/recipe-contract"
import { useEffect, useState } from "react"

export function Datadinding() {

    const [recipes, setRecipe] = useState<RecipeContarct>();

    function LoadData() {
        axios.get('https://dummyjson.com/recipes')
            .then(response => {
                setRecipe(response.data);
            })
    }
    useEffect(() => {
        LoadData();
    }, [])

    return (<div className="container-fluid">
        {
            recipes?.recipes.map(item=> <div key={item.id} className="card">
       
            <img className="card-img-top" src="" />
            <div className="card-body">
                <div className="card-title">
                    <p className="card-text">
                        {item.name}
                    </p>
                </div>
                <ul className="list-group list-group-flush">
                    <li className="list-group-item"></li>
                    <li className="list-group-item"></li>
                    <li className="list-group-item"></li>
                </ul>
                <div className="card-footer">
                    <button className="btn btn-warning">Add to Cart</button>
                </div>

            </div>
        </div>)}
    </div>)
}