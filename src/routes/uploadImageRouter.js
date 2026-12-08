import express from "express";
import { uploadImage,getAllImage } from "../controller/imageController.js";
import upload from "../middleware/uploadImage.js";

const router = express.Router()
router.post("/upload",upload.single("image"),uploadImage)
router.get("/",getAllImage)

export default router;