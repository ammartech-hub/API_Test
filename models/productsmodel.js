import pool from "../config/db.js";

const Product = {
  // Get all products
  getAll: async () => {
    try {
      const { rows } = await pool.query("SELECT * FROM thing ORDER BY id ASC");
      return rows;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  // Get product by ID
  getById: async (id) => {
    try {
      const { rows } = await pool.query(
        "SELECT * FROM thing WHERE id = $1",
        [id]
      );
      return rows[0];
    } catch (error) {
      console.error("Error fetching product:", error);
      throw error;
    }
  },

  // Create a new product
  create: async (name, price, quantity) => {
    try {
      const { rows } = await pool.query(
        "INSERT INTO thing (name, price, quantity) VALUES ($1, $2, $3) RETURNING *",
        [name, price, quantity]
      );
      return rows[0];
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },

  // Update an existing product
  update: async (id, name, price, quantity) => {
    try {
      const { rows } = await pool.query(
        "UPDATE thing SET name = $1, price = $2, quantity = $3, updated_at = NOW() WHERE id = $4 RETURNING *",
        [name, price, quantity, id]
      );
      return rows[0];
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  // Delete a product
  remove: async (id) => {
    try {
      await pool.query("DELETE FROM thing WHERE id = $1", [id]);
      return { message: "Product deleted successfully!" };
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  }
};

export default Product;
