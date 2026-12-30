import express from "express"
import authRouter from "./authRoute.js"
import CategoryRouter from "./categoryRouter.js"
import uploadImageRouter from "./uploadImageRouter.js"
import {sendEmail} from "../utils/sendEmail.js"
import likeRouter from "./likeRouter.js"

const router = express.Router()

router.use("/auth",authRouter)
router.use("/catogory",CategoryRouter)
router.use("/image",uploadImageRouter)
router.post("/email",sendEmail)
router.use("/like",likeRouter)
export default router