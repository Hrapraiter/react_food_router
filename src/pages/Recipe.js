import './Recipe.css';

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMealByID } from '../api';

import Preloader from '../components/Preloader';

function Recipe() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState({});
    useEffect
    (
        () => { getMealByID(id).then(data => setRecipe(data.meals[0])) }
         , [id]        
    )
    return (
        <div className="wrap">
            {
                !recipe.idMeal
                ? <Preloader />
                    : <div className="recipe">
                            
                            <h1>{ recipe.strMeal }</h1>
                            <h3>Category: {recipe.strCategory}</h3>
                            <h3>Country:     {recipe.strCountry ? recipe.strCountry : "N/A"}</h3>

                        <div className="recipe-header">
                            <div className="recipe-brief">
                            
                            <table>
                                <thead>
                                    <tr>
                                        <th>Incredient</th>
                                        <th>Measure</th>
                                    </tr>
                                </thead>
                                    
                                <tbody>
                                    {
                                        Object.keys(recipe).map
                                        (
                                            key =>
                                            {
                                                if (key.includes('Ingredient') && recipe[key])
                                                {
                                                    return (
                                                        <tr>
                                                            <td>{recipe[key]}</td>
                                                            <td>{recipe[`strMeasure${key.slice(13)}`]}</td>
                                                        </tr>
                                                    );
                                                }
                                                return null;
                                            }
                                        )
                                    }
                                </tbody>
                            </table>
                            </div>
                            <img className="recipe-image" src={recipe.strMealThumb} alt="FoodPhoto" />
                            {
                            //     !recipe.strYoutube ? null : 
                            //     (
                            //         <div className="video-container">
                            //                 <video title={id}
                            //                     src={recipe.strYoutube}
                            //                     allowFullScreen
                            //                 />
                            //         </div>
                            //     )
                            }
                        </div>

                        <p>{recipe.strInstructions}</p>
                  </div>
            }         
        </div>
    );
}
export default Recipe;