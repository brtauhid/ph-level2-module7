import express, { type Application, type Request, type Response } from "express";
import { queryObjects } from "node:v8";
import {Pool} from "pg"
const app:Application = express()
const port = 5000

app.use(express.json())
app.use(express.text())
app.use(express.urlencoded({extended:true}))

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_jFDzOV43dEAh@ep-rapid-wildflower-biy2huzm.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require"
})

// console.log(pool)

const initDB = async()=>{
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
} catch (error) { // kono error thakle ta show korbe
  console.log(error) // error message ta console e show korbe
}
};

initDB();

app.get('/', (req:Request, res:Response) => {
  console.log(req)
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Tauhid"
  })
})

app.post('/api/v1/users', async (req:Request, res:Response)=>{
  // console.log(req.body)
  // const body = req.body;
  
  try {
  const {name,age,email, password} = req.body;

  const result = await pool.query(`
    INSERT INTO users(name,age,email,password)
    VALUES($1,$2,$3,$4) RETURNING *
    `,[name,age,email,password]
  ); 

    // console.log(id)

  res.status(201).json({
    success: true,
    message: "New user created",
    // data: {section,name,age}, // -> ai data ta postmane e response hishabe dekhacche. 
    data: result.rows[0]
  })
  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
  
});

// getting all users and a single user with params
app.get("/api/v1/users",async(req:Request, res:Response)=>{
  try {
    const result = await pool.query(`
      SELECT * FROM users
      `)
      // console.log(result)

    res.status(200).json({
      success:true,
      message:"All user list retrived",
      data:result.rows
    })

  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
})

// getting single user details
app.get("/api/v1/users/:id",async(req:Request,res:Response)=>{
  try {
    const {id} = req.params;
    const result = await pool.query(`
      SELECT * FROM users WHERE id=$1`,[id])
      // console.log(result)

      res.status(200).json({
      success:true,
      message:`Single user information retrived successfully`,
      data:result.rows[0]
    })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error?.message,
      error:error
    })
  }
})

// update user information
app.put("/api/v1/users/:id",async(req:Request,res:Response)=>{

  // name = COALESCE($1,name), -> ekhane COALESCE er mane hocche jodi $1(name) e kono update thake taile update ta hobe. r jodi kono update korar moto na thake taile null hishabe saita pass hobe and ager jai value ta ache saitai thakbe.
// WHERE id=$5 -> kon id te update ta hobe ta bujhay
// name ?? null -> ?? diye bujhacche j jodi name ta null or undifined hoy taile value ta NULL send korbe.
// RETURNING * -> update korar pore result ta return korte hoy. tai RETURNING * use kora hoy
// updated_At = NOW() -> jokhon e update kora hobe sai update er time ta DB te save hobe.
  try {
    const {id} = req.params;
    const {name,password,age,is_Active} = req.body;
    const result = await pool.query(`
      UPDATE users
      SET
      name = COALESCE($1,name),
      password = COALESCE($2,password),
      age = COALESCE($3,age),
      is_Active = COALESCE($4,is_Active),
      updated_At = NOW()
      WHERE id=$5 RETURNING *
      `,[name ?? null, password ?? null, age ?? null, is_Active ?? null, id]);

      console.log(result);

      res.status(200).json({
      success:true,
      message:`Single user information updated successfully`,
      data:result.rows[0]
    })

  } catch (error:any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error
  })
  }
})

// Delete user
app.delete("/api/v1/users/:id", async(req:Request,res:Response)=>{
  try {
    const {id} = req.params;
    const result = await pool.query(`
      DELETE from users WHERE id=$1
      `,[id])

      if(result.rowCount===0){
        res.status(404).json({
      success:true,
      message:"User not found!",
    })
      }

      res.status(200).json({
      success:true,
      message:`User deleted successfully`,
    })
    
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error?.message,
      error:error
    })
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})