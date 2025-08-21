const http = require('http');
const bodyParser = require('body-parser');

const express = require('express');

const app = express();

app.get('/favicon.ico', (req, res) => res.status(204).end());

// we create middleware by using use function. : app.use(()=>{})
// need to call next function to pass request to next middleware  : next();
// send is a utility function that allows us to send a response. : res.send(...);

app.use(bodyParser.urlencoded());

app.use('/add-product',(req, res, next) => {
    res.send('<form action="/product" method="POST"><input type = "text" name = "title"><button type="submit">Add product</button></form>'); 
});

app.post('/product',(req, res, next) => {
    console.log(req.body);
    res.redirect('/'); // redirect method is used for redirection.
});

app.use('/',(req, res, next) => {
    res.send('<h1>Hello from Express JS..!</h1>'); // send is a utility function that allows us to send a response.
});

const server = http.createServer(app);

server.listen(3000);
