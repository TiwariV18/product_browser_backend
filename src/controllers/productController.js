const pool = require("../db/db");

const getProducts = async (req, res) => {
  try {

    const limit = Math.min(
     Math.max(Number(req.query.limit) || 20, 1),100
);

    const category = req.query.category;

    const cursorUpdatedAt = req.query.cursorUpdatedAt;

    const cursorId = req.query.cursorId;

    let query = `
      SELECT *
      FROM products
    `;

    const values = [];

    let conditions = [];

    if (category) {
      values.push(category);
      conditions.push(`category = $${values.length}`);
    }

    if (cursorUpdatedAt && cursorId) {
      values.push(cursorUpdatedAt);
      values.push(cursorId);

      conditions.push(
        `(updated_at, id) < ($${values.length - 1}, $${values.length})`
      );
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(" AND ")}`;
    }

    values.push(limit);

    query += `
      ORDER BY updated_at DESC, id DESC
      LIMIT $${values.length}
    `;

    const result = await pool.query(query, values);

    const products = result.rows;

    let nextCursor = null;

    if (products.length > 0) {
      const lastProduct = products[products.length - 1];

      nextCursor = {
        updatedAt: lastProduct.updated_at,
        id: lastProduct.id
      };
    }

    res.json({
      products,
      nextCursor
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  getProducts
};