import pool from "../config/db.js";
import generateInvoice from "../utils/generateInvoice.js";

export const createTransaction = async (items) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let total = 0;
    const productCache = {}; // Cache untuk menghindari query duplikat

    // Validasi dan hitung total
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const productId = item.product_id;

      // Ambil product data dari cache atau database
      if (!productCache[productId]) {
        const product = await client.query(
          "SELECT * FROM products WHERE id=$1",
          [productId],
        );

        if (product.rows.length === 0) {
          throw new Error(`Product with ID ${productId} not found`);
        }

        productCache[productId] = product.rows[0];
      }

      const data = productCache[productId];

      if (item.quantity <= 0) {
        throw new Error(
          `Invalid quantity for product ID ${productId}. Quantity must be greater than 0`,
        );
      }

      if (data.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for product ID ${productId}. Available: ${data.stock}, Required: ${item.quantity}`,
        );
      }

      const subtotal = data.price * item.quantity;
      total += subtotal;
    }

    const invoice = await generateInvoice();

    const trx = await client.query(
      `INSERT INTO transactions (invoice_number, total_price)
       VALUES ($1, $2) RETURNING *`,
      [invoice, total],
    );

    const transaction_id = trx.rows[0].id;

    // Insert transaction items dan update stock
    for (let item of items) {
      const data = productCache[item.product_id];
      const subtotal = data.price * item.quantity;

      await client.query(
        `INSERT INTO transaction_items (transaction_id, product_id, quantity, subtotal)
         VALUES ($1, $2, $3, $4)`,
        [transaction_id, item.product_id, item.quantity, subtotal],
      );

      await client.query(`UPDATE products SET stock = stock - $1 WHERE id=$2`, [
        item.quantity,
        item.product_id,
      ]);
    }

    await client.query("COMMIT");

    return {
      invoice_number: invoice,
      total_price: total,
      transaction_id: transaction_id,
    };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};
