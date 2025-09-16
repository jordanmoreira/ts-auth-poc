import { pool } from '../db/index.js';
import { userQueries } from '../db/queries.js';

export async function addUser(  username: string, 
                                email: string, 
                                passwordHash: string )
                                
{
    const values = [username, email, passwordHash];
    const result = await pool.query(userQueries.insertUser, values);
    
    return result.rows[0];
}

export async function getAllUsers() {
  const result = await pool.query(userQueries.getAllUsers);
  return result.rows;
}