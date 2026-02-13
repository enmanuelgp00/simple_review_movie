import express from 'express'
import ReviewCtrl from './reviews.controller.js'

const router = express.Router()

router.route("/").get(ReviewCtrl.apiGetAllReviews);

router.route("/new")
    .post(ReviewCtrl.apiPostReview)
    .get(( req, res ) => res.status(404).json({"error":"not found"}));

router.route("/:id")
    .get(ReviewCtrl.apiGetReview)
    .put(ReviewCtrl.apiUpdateReview)
    .delete(ReviewCtrl.apiDeleteReview);


export default router
