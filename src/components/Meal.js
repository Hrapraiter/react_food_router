import { Link } from 'react-router-dom';

function Meal(props)
{
    return (
        <div className="card">
            <img src={props.strMealThumb} alt={props.strMeal} />
            <h2>{props.strMeal}</h2>
            <div className="card-action">
                <Link to={ `/react_food_router/meal/${props.idMeal}`} >Open</Link>
            </div>
        </div>
    );
}
export default Meal;