import { Pool } from 'pg';
import { DB_CONFIG } from '../config/env.js';

export const pool = new Pool(DB_CONFIG);