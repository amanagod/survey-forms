const sql = require("mssql");
const config = {
    user: process.env.user,
    password: process.env.password,
    server: process.env.server,
    database: process.env.database,
    options: {
        encryption: true,
        trustServerCertificate: true,
    }
}


sql.connect(config).then(() => {
    console.log("database connected")
    // sql.query(`   TRUNCATE TABLE TodoNishant`).then((data)=>{console.log(data)});


    
}
)
    .catch((err) => console.log(err));

module.exports = {
    sql,
}