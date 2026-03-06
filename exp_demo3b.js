const express = require('express');
const app = express();

const routedemo = require('./exp_demo3a.js');

//both exp-demo3a.js and exp-demo3b.js are in same directory

app.use('/routedemo', routedemo);

app.listen(3000, () => {
    console.log("The NodeJS server on port 3000 is now running....");
});




