import express from "express";
import userAuth from "../middleware/userAuth.js";
import { analyzeStock, getReports } from "../controllers/reportController.js";

const reportRouter = express.Router();

reportRouter.post("/analyze", userAuth, analyzeStock);
reportRouter.get("/history", userAuth, getReports);

export default reportRouter;




