// --- example-route.js ---
// • This is an example on how a simple route should be created
// • Routes are imported on index.js file and are used to declare our simple
// API endpoints.
// • Remember, this is a simple template and I will not complicate things but
// is a good practice to create one file on which you'll import all routes
// and import that file later on index.js. This way, index.js file will be
// more clean and simple to read.
// -----------------------------------------------------------------------------

const Example = require('./../../repo/example-repo')
const express = require('express')
const router = express.Router()

// • Declaring GET method
router.get('/list', async (req, res) => {
  // • Use mongoose to get all `examples` in our database
  // • How we got this find() method you'll ask? Well, that comes from our
  // declared mongoose model.
  // • If there is an error, Express catches it and sends an error response.
  const examples = await Example.find()

  // • Return all `examples` in JSON format
  res.json(examples)
})

// • Declaring POST method
router.post('/', async (req, res) => {
  // • Create and save `example` on MongoDB.
  // • We get information from request body
  await Example.create({
    title: req.body?.title,
    content: req.body?.content
  })

  // • Get and return all the `examples` after you create another
  res.json(await Example.find())
})

// • Export router to use it on other modules
module.exports = router
