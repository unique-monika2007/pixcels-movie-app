const express = require('express');
const app = express();
const port = 3001;

const movies = [
  {id: 1, title: "The Shawshank Redemption", year: 1994, genre: "Drama", vote_average: 9.3},
  {id: 2, title: "The Godfather", year: 1972, genre: "Crime", vote_average: 9.2},
  {id: 3, title: "The Dark Knight", year: 2008, genre: "Action", vote_average: 9.0},
  {id: 4, title: "Pulp Fiction", year: 1994, genre: "Crime", vote_average: 8.9}
];

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.get('/', (req, res) => {
  res.send(`
    <h1>Movies</h1>
    ${movies.map(m => `<div><h3>${m.title} (${m.year})</h3><p>${m.genre} | Rating: ${m.vote_average}</p></div>`).join('')}
  `);
});

app.listen(port, () => console.log(`Server on ${port}`));
