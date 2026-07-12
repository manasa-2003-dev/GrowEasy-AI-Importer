import { Router } from "express";
import { importCSV } from "../controllers/import.controller";

const router = Router();

router.post("/", importCSV);

export default router;