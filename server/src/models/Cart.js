const pool = require('../config/database');

// Create cart table if it doesn't exist
const createCartTable = async () => {
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS cart (
        id INT AUTO_INCREMENT PRIMARY KEY,
        userId INT NOT NULL,
        productId VARCHAR(50) NOT NULL,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image VARCHAR(255) NOT NULL,
        quantity INT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_product (userId, productId)
      )
    `);
  } catch (error) {
    // Table might already exist or foreign key constraint issue
    console.log('Cart table check:', error.message);
  }
};

createCartTable();

class Cart {
  static async getByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM cart WHERE userId = ?',
      [userId]
    );
    return rows;
  }

  static async addItem(userId, productId, name, price, image) {
    // Check if item exists
    const [existing] = await pool.execute(
      'SELECT * FROM cart WHERE userId = ? AND productId = ?',
      [userId, productId]
    );

    if (existing.length > 0) {
      // Update quantity
      await pool.execute(
        'UPDATE cart SET quantity = quantity + 1 WHERE userId = ? AND productId = ?',
        [userId, productId]
      );
    } else {
      // Insert new item
      await pool.execute(
        'INSERT INTO cart (userId, productId, name, price, image, quantity) VALUES (?, ?, ?, ?, ?, 1)',
        [userId, productId, name, price, image]
      );
    }
  }

  static async updateQuantity(userId, productId, change) {
    const [item] = await pool.execute(
      'SELECT quantity FROM cart WHERE userId = ? AND productId = ?',
      [userId, productId]
    );

    if (item.length > 0) {
      const newQuantity = item[0].quantity + change;
      if (newQuantity <= 0) {
        await Cart.removeItem(userId, productId);
      } else {
        await pool.execute(
          'UPDATE cart SET quantity = ? WHERE userId = ? AND productId = ?',
          [newQuantity, userId, productId]
        );
      }
    }
  }

  static async removeItem(userId, productId) {
    await pool.execute(
      'DELETE FROM cart WHERE userId = ? AND productId = ?',
      [userId, productId]
    );
  }

  static async getCount(userId) {
    const [rows] = await pool.execute(
      'SELECT SUM(quantity) as total FROM cart WHERE userId = ?',
      [userId]
    );
    return rows[0]?.total || 0;
  }
}

module.exports = Cart;

