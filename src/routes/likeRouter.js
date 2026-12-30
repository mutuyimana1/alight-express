import express from "express"
import { createLike, getAllLike } from "../controller/likeController.js"
import VerifyAccessToken from "../middleware/verifyToken.js"


const router = express.Router()

router.post("/:id",VerifyAccessToken("user"),createLike)
router.get("/",getAllLike)

export default router