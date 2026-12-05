import './CategoryList.css';
import CategoryItem from './CategoryItem';


function CategoryList(props)
{
    return (
        <div className="category-list">
            {
                props.catalog.map
                (
                    element =>
                    (
                        <CategoryItem key={element.idCategory} {...element} />
                    )
                )
            }
        </div>
    );
}
export default CategoryList;