const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// 🔥 CONEXIÓN A MONGODB
mongoose.connect('mongodb+srv://amauri23:amauri123@cluster0.moyp3uk.mongodb.net/miDB?retryWrites=true&w=majority')
.then(() => console.log('Conectado a MongoDB 🚀'))
.catch(err => console.log(err));

// MODELO
const Item = mongoose.model('Item', {
  nombre: String
});

const path = require('path');

// RUTAS

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// GET
app.get('/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// POST
app.post('/items', async (req, res) => {
  const nuevo = new Item({
    nombre: req.body.nombre
  });

  await nuevo.save();
  res.json(nuevo);
});

// PUT
app.put('/items/:id', async (req, res) => {
  const item = await Item.findByIdAndUpdate(
    req.params.id,
    { nombre: req.body.nombre },
    { new: true }
  );

  res.json(item);
});

// DELETE
app.delete('/items/:id', async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.send('Eliminado');
});

// SERVIDOR
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});