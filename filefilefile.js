const mysql = require('mysql2');

const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "qwerty",
  database: "minuandmebaas"
});

con.connect(err => {
  if (err) throw err;
  con.query("SELECT * FROM customers", (err, result, fields) => {
    if (err) throw err;
    console.log(result);
    console.log(fields);
  });
});