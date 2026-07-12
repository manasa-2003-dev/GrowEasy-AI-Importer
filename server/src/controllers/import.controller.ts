import { Request, Response } from "express";
import { extractCRMData } from "../services/ai.service";

export async function importCSV(
  req: Request,
  res: Response
) {
  try {
    const rows = req.body.rows;

    if (!rows || !Array.isArray(rows)) {
      return res.status(400).json({
        success: false,
        message: "Rows are required",
      });
    }

    const result = await extractCRMData(rows);

    return res.json({
      success: true,
      data: result,
    });
  } catch (error:any) {
    console.error("===== IMPORT ERROR =====");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error?.message || "AI Processing Failed",
    error: String(error),

    });
  }
}