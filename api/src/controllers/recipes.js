const { getAllRecipes } = require('../controllers/apiInfo')

const recipes = async (req, res) => {
    const { name } = req.query
    
    try {
        const allRecipes = await getAllRecipes();
        if (!name) res.send (allRecipes)
        else {
            let recipeName = await allRecipes.filter( r => r.name.toLowerCase().includes(name.toLowerCase()))
            
            if(!recipeName.length) {
                res.sendStatus(404)
            }else {
                res.send (recipeName)
            }
        }
    } catch (err) {
        console.error('Unable to load recipes:', err.message);
        res.status(502).json({ error: 'Unable to load recipes from Spoonacular or the database' });
    }
}

module.exports = {
    recipes
}