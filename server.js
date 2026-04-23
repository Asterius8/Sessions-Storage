const express = require('express')
const app = express();

//public
app.use(express.static('public'))

const PORT = 3000

app.listen(PORT, ()=>{
    console.log(`Server ejecutandose en http://localhost:${PORT}`) 
})