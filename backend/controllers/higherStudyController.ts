import type { Request, Response } from "express";
import db from "../db/db";

// Add a new education entry
export const addEducation = async (req: Request, res: Response) => {
  const { school, degree, field_of_study, start_date, end_date } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }
  const { login_id } = req.user;

  try {
    const query = `INSERT INTO education (school, degree, field_of_study, start_date, end_date, alumni_id, created_at)
                   VALUES (?, ?, ?, ?, ?, ?, NOW())`;

    const [result] = await db.query(query, [
      school,
      degree,
      field_of_study,
      start_date,
      end_date,
      login_id,
    ]);

    res.status(201).json({
      message: "Education entry added successfully",
      result,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error adding education entry",
      error: err,
    });
  }
};

// Update an existing education entry
export const updateEducation = async (req: Request, res: Response) => {
  const { education_id } = req.params; // Education ID from URL params
  const { school, degree, field_of_study, start_date, end_date } = req.body;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }
  const { login_id } = req.user;

  try {
    const query = `UPDATE education 
                     SET school = ?, degree = ?, field_of_study = ?, start_date = ?, end_date = ? 
                     WHERE education_id = ? AND alumni_id = ?`;

    const [result] = await db.query(query, [
      school,
      degree,
      field_of_study,
      start_date,
      end_date,
      education_id,
      login_id,
    ]);

    if ((result as any[]).length === 0) {
      return res.status(403).json({
        message: "You can only update your own education entries.",
      });
    }

    res.status(200).json({
      message: "Education entry updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating education entry",
      error: err,
    });
  }
};

// Delete an education entry
export const deleteEducation = async (req: Request, res: Response) => {
  const { education_id } = req.params;

  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }
  const { login_id } = req.user;

  try {
    const query = `DELETE FROM education WHERE education_id = ? AND alumni_id = ?`;

    const [result] = await db.query(query, [education_id, login_id]);

    if ((result as any[]).length === 0) {
      return res.status(403).json({
        message: "You can only delete your own education entries.",
      });
    }

    res.status(200).json({
      message: "Education entry deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting education entry",
      error: err,
    });
  }
};

// Fetch all education entries for a user
export const getEducation = async (req: Request, res: Response) => {
  const { login_id } = req.params;

  try {
    const query = `SELECT * FROM education WHERE alumni_id = ?`;

    const [result] = await db.query(query, [login_id]);

    res.status(200).json({
      message: "Education entries fetched successfully",
      result,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error fetching education entries",
      error: err,
    });
  }
};
