// --- index.js ---
// • This is the start (entry-point) of our application.
// • Mongoose is used to make communication with MongoDB easy and simple
// -----------------------------------------------------------------------------

const express = require('express')
const path = require('path')
const mongoose = require('mongoose')

// • Creating Express instance. Later we will use this to declare routes
const app = express()

// • Declare variables. Defaults work out of the box, but you can override them
// with environment variables. Replace `MEAN-Template-app` with your database's
// name.
const MONGO_DB = process.env.MONGO_DB || 'mongodb://127.0.0.1/MEAN-Template-app'
const PORT = process.env.PORT || 3000

// • `/dist/browser` is where `ng build` puts our front-end. You can change that
// on `angular.json` config file but don't forget to change below line too or
// server will not be able to locate our front-end part of application.
const CLIENT_DIR = path.join(__dirname, 'dist/browser')
app.use(express.static(CLIENT_DIR))

// • Parse JSON request bodies, so we can read them from `req.body`
app.use(express.json())

// • This is a special method called `middleware`. Every request will be
// executed on each request. If you want to exclude a specific route to make it
// not enter on this middleware, simply declare that route before this function
app.use((req, res, next) => {
  // • Implement your logic here.
  console.log(new Date().toISOString(), req.method, req.url)
  next()
})

// • We call use() on the Express application to add the Router to handle path,
// specifying an URL path on first parameter '/api/example'.
app.use('/api/example', require('./server/routes/example-route'))

// • Every other route that starts with `api/` but not declared above will
// return `not-found` status. Apply your `not-found` format here.
app.use('/api', (req, res) => {
  res.status(404).json({
    message: 'Endpoint not found',
    type: 'Not Found',
    status: 404
  })
})

// • Every other route not declared above will redirect us to Angular view
// called `index.html`. Be sure you have builded and created output files from
// angular app.
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(CLIENT_DIR, 'index.html'))
})

// • Connect to MongoDB database, then start listening for requests. If MongoDB
// is not running the application still starts, but the API can't return data.
mongoose.connect(MONGO_DB, { serverSelectionTimeoutMS: 1000 })
  .catch((error) => console.log('Could not connect to mongodb:', error.message))
  .then(() => {
    app.listen(PORT, (error) => {
      if (error) { throw error }
      console.log(`Application started successfully: http://localhost:${PORT}`)
    })
  })
