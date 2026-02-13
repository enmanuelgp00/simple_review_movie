import mongodb from 'mongodb'

const ObjectId = mongodb.ObjectId

let db_review;

export default class ReviewDAO {
   
    
    static async injectDB( dbclient ) { 
        if ( db_review ) { return }

        try {
            db_review = await dbclient.db("ej0_MoviesReviewDB").collection("reviews");            
            console.log("Connected to data base");

        } catch( err ) {
            console.err( err )
        }
    }

    static async getAllReviews() {
        return await db_review.find().toArray();
    }

    static async getReview( id ) {
        return await db_review.findOne( { _id : new ObjectId(id) });
    }

    static async getReviewByMovieId( movieId ) {

    }

    static async postReview( { movieId, user, review }) {
        try {
            
            return await db_review.insertOne( { movieId, user, review } );
        } catch ( ex ) {
            console.error( ex );
        }
    }

    static async deleteReview( id ) {
        try {
            return await db_review.deleteOne( { _id : new ObjectId(id) } );
        } catch( ex ) {
            console.error( ex );
        }
    }
 
    static async updateReview( id, { user, review } ) {
        try {
            return await db_review.updateOne(
                { _id : new ObjectId( id ) },
                { $set : { user, review } }
            );
        } catch( ex ) {
            console.error(ex);
        }
    }
}