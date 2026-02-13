import ReviewDAO from "../dao/reviewdao.js";

export default class ReviewCtrl {

    static async apiGetAllReviews( req, res, next ) {
        console.log("Getting all reviews");
        res.send( await ReviewDAO.getAllReviews() );
    }
    
    static async apiGetReview( req, res, next ) {
        
        let { id } = req.params;
        console.log(`Getting a review, id : ${ id }`);
        res.send( await ReviewDAO.getReview( id ) );
    }
    
    static async apiPostReview( req, res, next ) {
        console.log("Posting a review");
        res.send( await ReviewDAO.postReview( req.body ) );
    }
    
    static async apiUpdateReview( req, res, next ) {
        console.log("Updating a review");
        console.log( req.body );
        res.send( await ReviewDAO.updateReview( req.params.id, req.body ));
    }
    
    static async apiDeleteReview( req, res, next ) {
        console.log("Deleting a review");
        res.send( await ReviewDAO.deleteReview( req.params.id ))
    }

}