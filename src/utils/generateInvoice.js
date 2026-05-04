import pool from "../config/db.js";

const generateInvoice = async () => {
  const today = new Date();
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, "");

  const result = await pool.query(
    `SELECT COUNT(*) FROM transactions WHERE DATE(created_at) = CURRENT_DATE`,
  );

  const count = parseInt(result.rows[0].count) + 1;

  return `INV-${dateStr}-${String(count).padStart(3, "0")}`;
};

export default generateInvoice;
