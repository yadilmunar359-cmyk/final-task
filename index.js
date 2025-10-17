import express from 'express';
import { Pool } from 'pg';
 
const db = new Pool({
  user: 'postgres',
  password: 'ampon123',
  host: 'localhost',
  port: 5432,
  database: 'belajar-data-base',
  max:5
})

const app = express();
const port = 3000;

app.set("view engine" ,"hbs");
app.set("views" ,"src/assets/views");

app.use(express.static("src/assets"));
app.use(express.urlencoded({extended:true}));

app.get("/home", home);

app.get("/login", login);
app.post("/login", handlelogin)

app.listen( port, () => {
   console.log(`example app listening on port ${port}`);
    
 });


function home(req, res) {
    res.render('index');
};
function login(req,res) {
  res.render("login")
};
async function handlelogin(req,res) {
  let {name, email} = req.body;
  
  
  
    const query = `INSERT INTO public.user3(name, email) VALUES ('${name}','${email}')`
    const result = await db.query(query);
    res.redirect("/home");
  
}