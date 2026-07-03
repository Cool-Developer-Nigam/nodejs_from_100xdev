// const express = require("express");

// const app = express();

// app.get("/sum", function(req, res) {

// });

// app.get("/multiply", function(req, res) {
    
// });

// app.get("/divide", function(req, res) {
    

// });

// app.get("/subtract", function(req, res) {

// });

// app.listen(3000);


// this is the template for the code. You can implement the logic for each route to perform the respective arithmetic operations (sum, multiply, divide, subtract) based on query parameters passed in the request.Here's the complete implementation of the arithmetic operations for each route in your Express application:

const express = require("express");

const app = express();

app.get("/sum", function(req, res) {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);

    res.json({
        ans: a + b
    })
});

app.get("/multiply", function(req, res) {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    res.json({
        ans: a * b
    })
});

app.get("/divide", function(req, res) {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    res.json({
        ans: a / b
    })

});

app.get("/subtract", function(req, res) {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    res.json({
        ans: a - b
    })
});

app.listen(3000); 