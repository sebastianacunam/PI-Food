const axios = require('axios');
const { Recipe, Diet } = require('../db');
const { API_KEY } = process.env;

const getRecipeAPI = async () => {
    const recipesApi = await axios.get('https://api.spoonacular.com/recipes/complexSearch', {
        params: {
            apiKey: API_KEY,
            addRecipeInformation: true,
            number: 100,
        },
    });
    return recipesApi.data.results.map((recipe) => ({
        id: recipe.id,
        name: recipe.title,
        resume: recipe.summary,
        healthy: recipe.healthScore,
        diets: recipe.diets,
        image: recipe.image,
    }));
};

const getRecipesDbSecondTry = async () => {
    const dbInfo = await Recipe.findAll({ include: Diet });
    return dbInfo.map((recipe) => ({
        id: recipe.id,
        name: recipe.name,
        resume: recipe.resume,
        healthy: recipe.healthy,
        image: recipe.image,
        diets: recipe.diets.map((diet) => diet.name),
    }));
};

const getAllRecipes = async () => {
    let apiInfo;
    let apiError;
    try {
        apiInfo = await getRecipeAPI();
    } catch (error) {
        apiError = error;
    }

    const dbInfo = await getRecipesDbSecondTry();
    if (apiError) {
        if (dbInfo.length) return dbInfo;
        throw apiError;
    }
    return apiInfo.concat(dbInfo);
};

module.exports = {
    getRecipeAPI,
    getRecipesDbSecondTry,
    getAllRecipes,
};