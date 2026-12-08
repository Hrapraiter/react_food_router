import { useState, useEffect } from 'react';
import { getAllCategories } from '../api';

import CategoryList from '../components/CategoryList';

function Home()
{
    const [catalog, setCatalog] = useState([]);
    // getAllCategories().then(data => setCatalog(data.categories));
    useEffect
    (
        () =>
        {
            getAllCategories().then
            (
                (data) =>
                {
                    setCatalog(data.categories);
                }
            )
        },
        []
    );


    return (
        <div className="wrap">
            {/*<h1>Food router homepage</h1>*/}
            <CategoryList catalog={catalog} />
        </div>
    );
}
export default Home;
