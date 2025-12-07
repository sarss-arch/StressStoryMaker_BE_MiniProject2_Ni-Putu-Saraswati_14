const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.json({ success: true, message: 'TPM2-style Stress Story Maker API' })
})

module.exports = router
