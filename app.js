const express = require('express');
const axios = require('axios');
const app = express();
const path = require('path');

// Configure EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('index', {
    cocktails: [],
    error: "Something went wrong . Pleasetry again later."
  });
});

app.get('/', async (req, res) => {
    try {
        const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail');
        res.render('index', { 
          cocktails: response.data.drinks,
          error: null
         });
    } catch (error) {
        console.error(error);
        res.render("index", {
          cocktails: [],
          error: "Failed to fetch cocktails. Please try again later." });
    }
});

app.get('/random', async (req, res) => {
    try {
        const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/random.php');
        res.render('cocktail', { cocktail: response.data.drinks[0] });
    } catch (error) {
        console.error(error);
        res.redirect('/');
    }
});

app.get('/filter', async (req, res) => {
    try {
        const [categories, glasses, ingredients, alcoholic] = await Promise.all([
            axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list'),
            axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?g=list'),
            axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?i=list'),
            axios.get('https://www.thecocktaildb.com/api/json/v1/1/list.php?a=list')
        ]);
       
        res.render('filter', {
            categories: categories.data.drinks,
            glasses: glasses.data.drinks,
            ingredients: ingredients.data.drinks,
            alcoholic: alcoholic.data.drinks,
        });
    } catch (error) {
        console.error(error);
        res.redirect("/");
    }
});

app.post('/filter-results', async (req, res) => {
    try {
        let url = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?';

        const params = [];
        if (req.body.category) params.push(`c=${encodeURIComponent(req.body.category)}`);
        if (req.body.alcoholic) params.push(`a=${encodeURIComponent(req.body.alcoholic)}`);
        if (req.body.glass) params.push(`g=${encodeURIComponent(req.body.glass)}`);
        if (req.body.ingredient) params.push(`i=${encodeURIComponent(req.body.ingredient)}`);

        url += params.join("&")

        console.log("Making request to:", url)
        const response = await axios.get(url);
        let cocktails = [];
        if (response.data && response.data.drinks) {
          if (Array.isArray(response.data.drinks)) {
            cocktails = response.data.drinks;
          } else if(response.data.drinks !== "no data found") {
            cocktails = [response.data.drinks];
          }
        }

        console.log("Cocktails to render:", cocktails);
        res.render('index', {cocktails });
        
    } catch (error) {
        console.error("API Error:", error.message);
        res.render("index", {
          cocktails: [],
          error: "Failed to fetch cocktails. Please try different filters."
        });
    }
});

app.get('/cocktail/:id', async (req, res) => {
    try {
        const response = await axios.get(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${req.params.id}`);
        res.render('cocktail', { cocktail: response.data.drinks[0] });
    } catch (error) {
        console.error(error);
        res.redirect('/');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); 