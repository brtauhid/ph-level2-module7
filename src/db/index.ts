import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
  connectionString: config.connection_string
})

export const initDB = async()=>{
try {
  // CREATE TABLE users(  users namer table create kora holo | IF NOT EXISTS diye check kora hocche j ai table ta agai create kora ache naki. jodi thake taile new kore r Create korar dorkar nai. 
  //   id SERIAL (id gula auto serial wise create hobe) PRIMARY KEY (ai ID gula primary key hishabe use hobe), 
  //   name VARCHAR(255), -> name er jonno varchar use korlam
  //   email VARCHAR(255) NOT NULL, ->email er jonno varchar use korlam. Not null mane eta khali rakha jabe na, required er moto. etak CONSTANT bole.
  // password VARCHAR(255) NOT NULL, -> same as email
  // age INT -> age er jonno integer neya holo
  //   is_Active BOOLEAN DEFAULT true,-> eta ekta FLAG. ekhane create er shomoy ekta user auto Active thakbe sheta bola ache.
  // created_at TIMESTAMP DEFAULT NOW(), -> KOKHON user ta create kora hoyeche ta by Defauly Timestamp diye set hobe. and time ta hobe created moment e NOW() diye
  // updated_at TIMESTAM DEFAULT NOW() -> KOKHON user ta Update kora hoyeche ta by Defauly Timestamp diye set hobe. and time ta hobe created moment e NOW() diye

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(  
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    age INT,
    is_Active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP  DEFAULT NOW()
    );
    `)
  console.log("Database Connected!!") // DB connect hole console e msg dibe


  //Creating profile table===========================
      // user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE -> profile table e user_id ta store hobe ai field e. UNIQUE diye one to one relation bujhay. REFERENCES diye kono table er sathe realtion hobe sheta bujhay. users(id) diye user_id ta users table er id er sathe link hobe eta bujhay. ON DELETE CASCADE diye bujhay j jodi users table theke id delete kora hoy taile profile table theke o sai id er sathe link kora profile ta delete hoye jabe.


  await pool.query(`
    CREATE TABLE IF NOT EXISTS profile(
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    address TEXT,
    phone VARCHAR(15),
    gender VARCHAR(15),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP  DEFAULT NOW()
    )
    `)

await pool.query(
  `
  CREATE TABLE IF NOT EXISTS settings(
  id SERIAL PRIMARY KEY,
  user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  theme VARCHAR(15),
  language VARCHAR(15),
  notification_enabled BOOLEAN DEFAULT true,
  timezone VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP  DEFAULT NOW()
  )`
)

} catch (error) { // kono error thakle ta show korbe
  console.log(error) // error message ta console e show korbe
}


};