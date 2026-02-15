const Review=require("./models/review.js");
module.exports.isLoggidIn=(req,res,next)=>{
    if(!req.isAuthenticated()){   //isAuthenticated() this is default function which check the user is loggid in with the help of sessions 
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","you must be loggid in ! "); 
       return res.redirect("/login");
    } 
    next();
} 

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};
