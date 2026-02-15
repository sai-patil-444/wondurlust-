const express=require("express"); 
const router=express.Router(); 
const Listing=require("../models/listing.js"); 
const Review=require("../models/review.js");  
const listings=require("../routes/listing.js"); 
const {isLoggidIn}=require("../middleware.js"); 
const listingController=require("../controllers/listing.js");
const multer=require("multer"); 

const {storage}=require("../cloudConfig.js");
const upload=multer({storage}); // multer is used to store the files and  dest: "/upload" is the destination to store the files temperory 


router.get("/",listingController.index); //number1 

router.get("/new",isLoggidIn,listingController.renderNewForm); //number2 
//show route 
router.get("/:id",listingController.showListing);//number3

//create route 
router.post("/",isLoggidIn,upload.single("listing[image]"), listingController.createListing); //number4 
// router.post("/",upload.single("listing[image]"), (req, res) => {
//     res.send(req.file);
// });

          
//edit route 
router.get("/:id/edit",isLoggidIn,listingController.renderEditForm);//number5

//update route 
router.put("/:id",upload.single("listing[image]"), listingController.updateListing); //number6

//delete route 
router.delete("/:id",isLoggidIn,listingController.deleteListing); //number7

module.exports=router; 