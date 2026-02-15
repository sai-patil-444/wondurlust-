const express=require("express"); 
const router=express.Router({mergeParams:true}); 
const Review=require("../models/review.js");
const Listing=require("../models/listing.js"); 
const {isLoggidIn,isReviewAuthor}=require("../middleware.js"); 
const reviews=require("../controllers/reviews.js");

//review route 
// post method 


router.post("/", isLoggidIn, reviews.createReview); //number1 

// review delete route 
router.delete("/:reviewId",isLoggidIn,isReviewAuthor, reviews.deleteReview); //number 2 
module.exports=router; 