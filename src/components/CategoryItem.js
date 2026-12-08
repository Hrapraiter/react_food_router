import './CategoryItem.css';

import { Link } from 'react-router-dom';
function CategoryItem(props)
{
    return (
        <div className="card">
            <img src={props.strCategoryThumb} title={props.strCategory} alt="FoodPhoto"/>
            <h2>{props.strCategory}</h2>
            <p>{props.strCategoryDescription.slice(0,80)}</p>
            <div className="card-action">
                {/*<a href={`category-id=${props.idCategory}`}>Open</a>*/}
                <Link to={`/category/${props.strCategory}`}>Open</Link>
            </div>
        </div>
    );
}
export default CategoryItem;