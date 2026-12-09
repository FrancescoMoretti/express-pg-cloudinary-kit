const {Pool}=require('pg');

function createPool({host, port, user, password, database, ca, connectionLimit=10}){
    const pool=new Pool({
        host, port, user, password, database,
        ssl: {ca},
        max: connectionLimit
    });
    pool.on('error', err=>console.error('Errore su pool Postgres: ', err));
    return pool;
};

module.exports={createPool};