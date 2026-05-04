import * as service from "../services/transactionService.js";
import pool from "../config/db.js";
import { validateTransactionItem } from "../utils/validator.js";

export const createTransaction = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Items required" });
    }

    // Validasi setiap item
    const allErrors = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const itemErrors = validateTransactionItem(item, i);
      if (itemErrors.length > 0) {
        allErrors.push(...itemErrors);
      }
    }

    if (allErrors.length > 0) {
      return res
        .status(400)
        .json({ message: "Validation error", errors: allErrors });
    }

    const trx = await service.createTransaction(items);

    res.json(trx);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET history
export const getTransactions = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.*, 
      json_agg(
        json_build_object(
          'product_id', ti.product_id,
          'quantity', ti.quantity,
          'subtotal', ti.subtotal
        )
      ) as items
      FROM transactions t
      JOIN transaction_items ti ON ti.transaction_id = t.id
      GROUP BY t.id
    `);

    res.json(result.rows);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch transactions", error: err.message });
  }
};
