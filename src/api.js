import { API_URL } from './config';


const getAllCategories = async () => 
{
    const response = await fetch(API_URL + 'categories.php');
    return await response.json();
}
const getMealByID = async (id) =>
{
    const response = await fetch(API_URL + 'lookup?i=' + id);
    return await response.json();
}
const getMealByName = async (name) =>
{
    const responce = await fetch(API_URL + 'search.php?s=' + name);
    return await responce.json();
}
const getFilteredCategory = async (name) =>
{
    const responce = await fetch(API_URL + 'filter.php?с=' + name);
    return await responce.json();
}

export {
    getAllCategories, getFilteredCategory,
    getMealByID, getMealByName,
}; 