import logo from './logo.svg';

import './App.css';

import { Routes, Route } from 'react-router-dom';

import Layout   from './pages/Layout';
import Home     from './pages/Home';
import About    from './pages/About';
import Contacts from './pages/Contacts';
import NotFound from './pages/NotFound';
import Category from './pages/Category';
import Recipe   from './pages/Recipe';


const ABOUT =
{
    title: "TheMealDB API Guide",
    description: "An Easy to use Meal Recipe API for Developers and Food Lovers. Explore our comprehensive guide to TheMealDB API, including free and premium access, authentication, and detailed endpoint references to help you get the most out of our meal database."
};
function App() {
    return (
        <>
            <Routes>
                <Route path="/react_food_router" element={<Layout />}>
                    <Route index                    element={ <Home />  } />
                    <Route path="about"             element={<About about={ ABOUT } /> } />
                    <Route path="contacts"          element={<Contacts />} />
                    <Route path="category/:name"    element={<Category />} />
                    <Route path="meal/:id"          element={<Recipe />} />
                    <Route path="*"                 element={<NotFound />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
