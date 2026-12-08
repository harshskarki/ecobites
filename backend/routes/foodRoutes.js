const express = require('express');
const router = express.Router();
const {
  createFoodListing,
  getFoodListings,
  getMyDonations,
  getMyClaims,
  claimFoodListing
} = require('../controllers/foodController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getFoodListings)
  .post(protect, createFoodListing);

router.get('/my-donations', protect, getMyDonations);
router.get('/my-claims', protect, getMyClaims);

router.route('/:id/claim').put(protect, claimFoodListing);

module.exports = router;