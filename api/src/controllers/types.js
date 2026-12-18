const { Diet } = require('../db');
const { API_KEY } = process.env;
const axios = require('axios');

const types = async (req, res) => {
    try {
        const allDiets = await Diet.findAll();
        if (allDiets.length) return res.json(allDiets);

        const apiCall = await axios.get('https://api.spoonacular.com/recipes/complexSearch', {
            params: {
                apiKey: API_KEY,
                addRecipeInformation: true,
                number: 100,
            },
        });
        const diets = new Set(apiCall.data.results.flatMap((recipe) => recipe.diets));
        await Promise.all(Array.from(diets, (name) => Diet.findOrCreate({ where: { name } })));

        return res.json(await Diet.findAll());
    } catch (error) {
        return res.status(502).json({ error: 'Unable to load diet types from Spoonacular' });
    }
};

module.exports = { types };