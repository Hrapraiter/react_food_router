import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getFilteredCategory } from '../api';

import MealList from '../components/MealList';
import Preloader from '../components/Preloader';

function Category()
{
    const { name } = useParams();
    const [meals, setMeals] = useState([]);
    useEffect
    (
        () =>
        {
            getFilteredCategory(name).then
                (
                    data => setMeals(data.meals)
                )

        },
        [name]
    );
    //console.log("Category : ",meals);
    return (
        <div className="wrap">            
            {
                meals.length == 0  ? <Preloader />
                                   : <MealList meals={meals} />
            }
        </div>
    );
}
export default Category;