const express = require("express");
const path = require('path')

const app = express();

app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'))
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.render('home')
})

app.get('/about', (req, res) => {
  res.render('about')
})



const port = 3000;

// connectDb()
app.listen(port, () => {
  console.log(`The server is running on port => ${port}`);
});