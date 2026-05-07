const express = require('express')
const app = express()
const hostname = '127.0.0.1';
const port = 3002

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/name', (req, res) => {
  res.send('kavya!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
