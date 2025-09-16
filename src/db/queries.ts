export const userQueries = {
  insertUser: `
    INSERT INTO users (username, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING *;
  `,

  getAllUsers: `
    SELECT id, username, email FROM users;
  `,

  getUserByEmail: `
    SELECT * FROM users WHERE email = $1;
  `,

  deleteUserById: `
    DELETE FROM users WHERE id = $1;
  `
};
