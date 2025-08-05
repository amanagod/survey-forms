const { sql } = require("./connection")


async function getData() {
    try {
        const data = await sql.query(`SELECT * FROM TodoNishant`);
        return data;
    } catch (error) {
        console.log(error)
    }
}

async function sendData(dataArray) {
    dataArray.answers.forEach(async(element) => {
        try {
            const result =await sql.query(`INSERT INTO TodoNishant (question,answer) VALUES ('${element.question}','${element.answer}')`)
            console.log("data inserted in database",result.rowsAffected);
        } catch (error) {
            console.log(error);
        }
    });
}

module.exports = {
    getData,
    sendData
}