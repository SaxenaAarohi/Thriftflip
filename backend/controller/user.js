import pool from "../db/index.js";

export const user = async(req, res) => {
    console.log("user controller");
       try {
    const { user_id,email, username, role, phone, address } = req.body;

    const query = `
      INSERT INTO users (id,email, name, role, phone, address)
      VALUES ($1, $2, $3, $4, $5 ,$6)
      RETURNING *;
    `;

    const values = [user_id,email, username, role, phone, address];

    const result = await pool.query(query, values);

    return res.json({
      success: true,
      user: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}
// async (req, res) => {
//   console.log("HIT /api/user !!!");

//   try {
//     const { email, username, role, phone, address } = req.body;

//     const query = `
//       INSERT INTO users (email, name, role, phone, address)
//       VALUES ($1, $2, $3, $4, $5)
//       RETURNING *;
//     `;

//     const values = [email, username, role, phone, address];

//     const result = await pool.query(query, values);

//     return res.json({
//       success: true,
//       user: result.rows[0],
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error" });
//   }
// }