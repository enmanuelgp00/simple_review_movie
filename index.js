import mongodb from 'mongodb'
import dotenv from 'dotenv'
import app from './server.js'
import ReviewDAO from './dao/reviewdao.js'

dotenv.config({ quiet: true })
const PORT = 3000;
const USER_NAME = process.env['USER_NAME']
const USER_PASSWORD = process.env['USER_PASSWORD']
const url = `mongodb://${USER_NAME}:${USER_PASSWORD}@127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&authSource=ej0_MoviesReviewDB&appName=mongosh+2.6.0`
           // `mongodb://${USER_NAME}:${USER_PASSWORD}@127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&authSource=ej0_MoviesReviewDB&appName=mongosh+2.6.0`
const mgclient = mongodb.MongoClient

mgclient.connect( url, {
    maxPoolSize: 50

}).catch( err => {
    console.error( err )
    process.exit(1)

}).then( ( client ) => {
    ReviewDAO.injectDB( client )
    app.listen( PORT, () => {
        console.log(`Listening on port : ${PORT}`)
    })
})


