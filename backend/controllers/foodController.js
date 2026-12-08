const Food = require('../models/Food');

// @desc    Create a new food listing
// @route   POST /api/food
// @access  Private (Must be logged in)
const createFoodListing = async (req, res) => {
  try {
    const { title, quantity, pickupLocation, expiryTime } = req.body;

    if (!title || !quantity || !pickupLocation || !expiryTime) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    const food = await Food.create({
      donor: req.user.id,
      title,
      quantity,
      pickupLocation,
      expiryTime
    });

    res.status(201).json(food);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all available food listings
// @route   GET /api/food
// @access  Private
const getFoodListings = async (req, res) => {
  try {
    const foods = await Food.find({ status: 'available' })
      .populate('donor', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json(foods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all food listings posted by the logged-in donor
// @route   GET /api/food/my-donations
// @access  Private (Donor only)
const getMyDonations = async (req, res) => {
  try {
    if (req.user.role !== 'donor') {
      return res.status(403).json({ message: 'Only donors can view donation history' });
    }

    const donations = await Food.find({ donor: req.user.id })
      .populate('claimedBy', 'name email phone address')
      .sort({ createdAt: -1 });

    res.status(200).json(donations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all food listings claimed by the logged-in NGO
// @route   GET /api/food/my-claims
// @access  Private (NGO only)
const getMyClaims = async (req, res) => {
  try {
    if (req.user.role !== 'ngo') {
      return res.status(403).json({ message: 'Only NGOs can view claimed pickups' });
    }

    const claims = await Food.find({ claimedBy: req.user.id })
      .populate('donor', 'name email phone address')
      .sort({ updatedAt: -1 });

    res.status(200).json(claims);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Claim a food listing (NGO only)
// @route   PUT /api/food/:id/claim
// @access  Private
const claimFoodListing = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({ message: 'Food listing not found' });
    }

    if (req.user.role !== 'ngo') {
      return res.status(403).json({ message: 'Only NGOs can claim food' });
    }

    if (food.status !== 'available') {
      return res.status(400).json({ message: 'This food has already been claimed' });
    }

    food.status = 'claimed';
    food.claimedBy = req.user.id;

    const updatedFood = await food.save();

    res.status(200).json(updatedFood);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createFoodListing,
  getFoodListings,
  getMyDonations,
  getMyClaims,
  claimFoodListing
};