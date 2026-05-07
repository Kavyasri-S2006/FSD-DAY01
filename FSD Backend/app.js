const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/name', (req, res) => {
  res.send('Kavyasri S')
})
app.get('/regno', (req, res) => {
  res.send('23AI029')
})
app.get('/color', (req, res) => {
  res.send('Black')
}
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})