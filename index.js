const express = require('express');
var cors = require('cors');
const bodyParser = require('body-parser')
require('dotenv').config();


const connection = require('./connection')
const userRoute = require('./routes/user');
const activityRoute = require('./routes/activity');
const taskRoute = require('./routes/task');
const courseRoute = require('./routes/course');
const enrolledRoute = require('./routes/enrolled');

const pruebaRoute = require('./routes/prueba');


const app = express();
app.use(cors());
//const bodyParser = require('body-parser');
app.use(bodyParser.json({ limit: '10mb' }));



app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use('/user',userRoute);
app.use('/activity',activityRoute);
app.use('/task',taskRoute);
app.use('/course',courseRoute);
app.use('/enrolled',enrolledRoute);

app.use('/prueba',pruebaRoute);


module.exports = app;