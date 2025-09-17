const express = require('express')
const app = express();

app.get('/', (req, res) => {
    res.send(`hii , from the server`);

})

app.listen(9000, () => {
    console.log(`server is running at port number 9000`);

})