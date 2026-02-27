const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrap.js");
const ExpressError = require("../utils/expressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn } = require("../middaleware.js");

const reviewcontroller = require("../controllers/review.js");

//review
//post review route
router.post("/",isLoggedIn, validateReview, wrapAsync (reviewcontroller.createReview));

//delete review route
router.delete("/:reviewId",isLoggedIn, wrapAsync(reviewcontroller.deleteReview));
module.exports = router;
