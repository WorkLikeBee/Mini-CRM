import 'dotenv/config';
import express from "express";
import pg from "pg";

const app = express();
const port = process.env.PORT || 3000; 

const db = new pg.Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD
}
);

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
// app.use((req, res, next) => {
//     console.log(req.method, req.path);
//     next();
// }); 
// check what's hitting server

app.get("/", async (req,res) => {
    if (req.query.search){
        const result = await db.query("SELECT * FROM contacts WHERE name ILIKE $1",[`%${req.query.search}%`]);
        res.render("contacts.ejs", {data: result.rows, counter: result.rows.length});
    }
    else{
        const result = await db.query("SELECT * FROM contacts");
        res.render("contacts.ejs", {data: result.rows, counter: result.rows.length});
    }

});

app.get("/contacts/new", (req, res) => {
    res.render("new.ejs");
});

app.get("/contacts/:id", async (req,res) => {
    // console.log("hit", req.params.id);
    const contact_info = await db.query("SELECT * FROM contacts WHERE id = $1", [req.params.id]);
    res.render("contact.ejs", {data: contact_info.rows[0]});
});

app.get("/contacts/:id/edit", async (req,res) =>{
    const contact_info = await db.query("SELECT * FROM contacts WHERE id = $1", [req.params.id]);

    res.render("edit.ejs", {data: contact_info.rows[0]});
});

app.post("/contacts", async (req,res) => {
    try {
        const data = req.body;
        await db.query("INSERT INTO contacts(name,email,phone,company,notes,status) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *", [data.name, data.email, data.phone, data.company, data.notes, data.status]);
        res.redirect("/");
    }
    catch(err){
        console.log(err);
        res.send(err.message);
    }
});

app.post("/contacts/:id", async (req,res) =>{
    const editted_data = req.body;
    await db.query("UPDATE contacts SET name = $1, email = $2, phone = $3, company = $4, notes = $5, status=$6 WHERE id = $7", [editted_data.name, editted_data.email,editted_data.phone,editted_data.company,editted_data.notes, editted_data.status, req.params.id]);
    res.redirect(`/contacts/${req.params.id}`);
});

app.post("/contacts/:id/delete", async (req,res) =>{
    await db.query("DELETE FROM contacts WHERE id = $1", [req.params.id]);
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server is running on ${port}`)
});
