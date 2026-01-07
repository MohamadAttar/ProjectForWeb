const pool = require('../config/database');

// Create favorites table if it doesn't exist
const createFavoritesTable = async () => {
  try {
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS favorites (
        id INT AUTO_INCREMENT PRIMARY KEY,
        userId INT NOT NULL,
        productId VARCHAR(50) NOT NULL,
        name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        image VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_product (userId, productId)
      )
    `);
  } catch (error) {
    console.log('Favorites table check:', error.message);
  }
};

createFavoritesTable();

class Favorite {
  static async getByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM favorites WHERE userId = ?',
      [userId]
    );
    return rows;
  }

  static async addItem(userId, productId, name, price, image) {
    try {
      await pool.execute(
        'INSERT INTO favorites (userId, productId, name, price, image) VALUES (?, ?, ?, ?, ?)',
        [userId, productId, name, price, image]
      );
    } catch (error) {
      // Item might already exist (unique constraint)
      if (error.code !== 'ER_DUP_ENTRY') {
        throw error;
      }
    }
  }

  static async removeItem(userId, productId) {
    await pool.execute(
      'DELETE FROM favorites WHERE userId = ? AND productId = ?',
      [userId, productId]
    );
  }

  static async getCount(userId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) as total FROM favorites WHERE userId = ?',
      [userId]
    );
    return rows[0]?.total || 0;
  }
}

module.exports = Favorite;

