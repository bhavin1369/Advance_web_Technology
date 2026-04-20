const db = require('../config/db.config')
async function fetchAll() {
    const {rows} = await db.query('SELECT * FROM categories');
    return rows;
}

async function addCat(name, desc) {
    const sql = 'INSERT INTO CATEGORIES(cat_name, cat_desc) VALUES($1, $2) RETURNING *;'
    const values = [name, desc];
    const {rows} = await db.query(sql, values);
    return rows[0];
}

module.exports = {
    fetchAll, 
    addCat
}