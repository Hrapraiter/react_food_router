import Meal from './Meal';

function MealList(props)
{
    // console.log("MealList : ", props);
    // console.log("MealList meals : ", props.meals.meals);
    return (
        <div className="category-list">
            {
                props.meals.meals.map
                (
                    meal =>
                    {
                        return <Meal key={ meal.idMeal } {...meal} />
                    }
                )
            }
        </div>
    );
}
export default MealList;