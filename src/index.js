const express = require('express');
const { Pool } = require('pg');
const { dbConfig } = require('./config');
const userRoutes = require('./routes/users');

const app = express();
app.use(express.json());

const pool = new Pool(dbConfig);
app.locals.db = pool;

app.use('/api/users', userRoutes);

module.exports = app;

if (require.main === module) {
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
        console.log(`Server listening on port ${port}`);
    });
}
