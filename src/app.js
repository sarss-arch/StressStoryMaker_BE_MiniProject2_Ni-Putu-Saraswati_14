require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const bodyParser = require('body-parser')
const path = require('path')

const indexRoute = require('./routes/index')
const categoryRoute = require('./routes/categoryRoutes')
const storyRoute = require('./routes/storyRoutes')

const app = express()
app.use(morgan('dev'))
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// static public and uploads
app.use(express.static(path.join(__dirname, '..', 'public')))
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

// routes
app.use('/', indexRoute)
app.use('/api/categories', categoryRoute)
app.use('/api/stories', storyRoute)

// error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ success: false, message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 3000
if (require.main === module) {
  app.listen(PORT, () => console.log('Server running on port', PORT))
}

module.exports = app
