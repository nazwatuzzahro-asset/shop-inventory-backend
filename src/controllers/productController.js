import pool from "../config/db.js";
import { validateProductData, isValidId } from "../utils/validator.js";

// GET all
export const getProducts = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to fetch products", error: err.message });
  }
};

// CREATE
export const createProduct = async (req, res) => {
  try {
    const data = req.body;

    if (Array.isArray(data)) {
      const allErrors = [];

      // Validasi setiap item dalam array
      for (let i = 0; i < data.length; i++) {
        const errors = validateProductData(data[i]);
        if (errors.length > 0) {
          allErrors.push(`Item ${i}: ${errors.join(", ")}`);
        }
      }

      if (allErrors.length > 0) {
        return res
          .status(400)
          .json({ message: "Validation error", errors: allErrors });
      }

      const values = [];
      const placeholders = [];

      data.forEach((item, i) => {
        const index = i * 4;

        placeholders.push(
          `($${index + 1}, $${index + 2}, $${index + 3}, $${index + 4})`,
        );

        values.push(item.name, item.category, item.price, item.stock);
      });

      const query = `
        INSERT INTO products (name, category, price, stock)
        VALUES ${placeholders.join(", ")}
        RETURNING *
      `;

      const result = await pool.query(query, values);
      return res.json(result.rows);
    }

    // fallback single insert
    const errors = validateProductData(data);
    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation error", errors });
    }

    const { name, category, price, stock } = data;

    const result = await pool.query(
      `INSERT INTO products (name, category, price, stock)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, category, price, stock],
    );

    res.json(result.rows[0]);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to create product", error: err.message });
  }
};

// UPDATE
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validasi ID
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    // Validasi data yang dikirim
    const errors = validateProductData(req.body, true);
    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation error", errors });
    }

    const { name, category, price, stock } = req.body;

    const result = await pool.query(
      `UPDATE products
       SET name=$1, category=$2, price=$3, stock=$4
       WHERE id=$5 RETURNING *`,
      [name, category, price, stock, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to update product", error: err.message });
  }
};

// DELETE
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validasi ID
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const result = await pool.query(
      "DELETE FROM products WHERE id=$1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Failed to delete product", error: err.message });
  }
};
