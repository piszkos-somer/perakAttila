const express = require('express');
const app = express();
const cors = require('cors');
const mysql = require('mysql');
app.use(cors());


//adatbázis kapcsolat létrehozása
const db = mysql.createConnection({
    user: "root",
    host: "127.0.0.1",
    port: 3307,
    password: "",
    database: "kozutak"
});

//gyökér útvonal, tesztelésre
app.get("/", (req, res) => {
    res.send("Fut a backend!");
});

//régiók listázása

app.get("/regiok", (req, res) => {
    const sql = "SELECT * FROM `regiok`";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        return res.json(result);
    })
});


app.get("/megyek", (req, res) => {
    const sql = "SELECT megyenev FROM `megyek` WHERE megyenev LIKE 'S%'";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        return res.json(result);
    })
});

app.get("/hossz", (req, res) => {
    const sql = "SELECT datum, hossz FROM `kozutak_hossza` WHERE datum >2020";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        return res.json(result);
    })
});

//Regio törlése id alapján
app.delete("/torles/:id", (req, res) => {
    const regioId = req.params.id;
    const sql = "DELETE FROM `regiok` WHERE Rid = ?";
    db.query(sql, [regioId], (err, result) => {
        if (err) {
            return res.json(err);
        }
        return res.json(result);
    })
});

app.listen(3001, () => {
    console.log("Server is running on port 3001");
});