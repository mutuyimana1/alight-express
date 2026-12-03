import express from "express"
import authRouter from "./authRoute.js"
import CategoryRouter from "./categoryRouter.js"
import uploadImageRouter from "./uploadImageRouter.js"

const router = express.Router()

router.use("/auth",authRouter)
router.use("/catogory",CategoryRouter)
router.use("/image",uploadImageRouter)
export default router