const pool = require("../db/db");

const categories = [
  "Electronics",
  "Fashion",
  "Books",
  "Home",
  "Sports",
  "Beauty",
  "Toys"
];

const TOTAL_PRODUCTS = 200000;
const BATCH_SIZE = 5000;

async function seedProducts() {
  try {
    console.log("Starting seed...");

    for (let batch = 0; batch < TOTAL_PRODUCTS / BATCH_SIZE; batch++) {
      const values = [];
      const placeholders = [];

      for (let i = 0; i < BATCH_SIZE; i++) {
        const productNumber = batch * BATCH_SIZE + i + 1;

        const name = `Product ${productNumber}`;

        const category =
          categories[Math.floor(Math.random() * categories.length)];

        const price = (Math.random() * 10000).toFixed(2);

        const createdAt = new Date(
          Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)
        );

        const updatedAt = new Date(
          createdAt.getTime() +
          Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)
        );

        const baseIndex = i * 5;

        placeholders.push(
          `($${baseIndex + 1},$${baseIndex + 2},$${baseIndex + 3},$${baseIndex + 4},$${baseIndex + 5})`
        );

        values.push(
          name,
          category,
          price,
          createdAt,
          updatedAt
        );
      }

      const query = `
        INSERT INTO products
        (name, category, price, created_at, updated_at)
        VALUES ${placeholders.join(",")}
      `;

      await pool.query(query, values);

      console.log(
        `Inserted ${(batch + 1) * BATCH_SIZE} products`
      );
    }

    console.log("Seeding complete");
    process.exit(0);

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedProducts();