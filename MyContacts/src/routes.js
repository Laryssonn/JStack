const { Router } = require('express');
const ContatcController = require('./app/controllers/ContactController');
const CategoryController = require('./app/controllers/CategoryController');

const router = Router();

// Contacs Routes

router.get('/contacts', ContatcController.index);
router.get('/contacts/:id', ContatcController.show);
router.delete('/contacts/:id', ContatcController.delete);
router.post('/contacts', ContatcController.store);
router.put('/contacts/:id', ContatcController.update);

// Category Routes

router.get('/categories', CategoryController.index);
router.get('/categories/:id', CategoryController.show);
router.post('/categories', CategoryController.store);
router.delete('/categories/:id', CategoryController.delete);
router.put('/categories/:id', CategoryController.update);

module.exports = router;
