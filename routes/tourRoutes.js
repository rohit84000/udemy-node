const express = require('express')
const tourController = require('./../controllers/tourController')

const router = express.Router()

router.route('/').get(tourController.getAllTours)
router.route('/store').post(tourController.store)
router.route('/:id').get(tourController.findById)
router.route('/:id/update').post(tourController.findAndUpdate)

module.exports = router;