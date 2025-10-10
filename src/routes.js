const express = require('express');
const { login } = require('./controllers/login');
const unitarioController = require('./controllers/unitarios');
const loteController = require('./controllers/lotes');
const usuarioController = require('./controllers/usuario');
const authMiddleware = require('./middlewares/authMiddleware');

const router = express.Router();

// Rota de teste
router.get('/', (req, res) => {
  res.json({ message: 'API funcionando!' });
});

// Rota de login (protegidas)
router.post('/login', login);
router.get('/login', authMiddleware, usuarioController.read);

// Rotas de Usuario (não protegidas)
router.post('/usuario', usuarioController.create);
router.get('/usuario', usuarioController.read);
router.get('/usuario/:id', usuarioController.readOne);
router.put('/usuario/:id', usuarioController.update);
router.delete('/usuario/:id', usuarioController.remove);

// Rotas de Unitario (não protegidas)
router.post('/unitarios', unitarioController.create);
router.get('/unitarios', unitarioController.read);
router.get('/unitarios/:id', unitarioController.readOne);
router.put('/unitarios/:id', unitarioController.update);
router.delete('/unitarios/:id', unitarioController.remove);

// Rotas de Lote (não protegidas)
router.post('/lotes', loteController.create);
router.get('/lotes', loteController.read);
router.get('/lotes/:id', loteController.readOne);
router.put('/lotes/:id', loteController.update);
router.delete('/lotes/:id', loteController.remove);

module.exports = router;
