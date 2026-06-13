const express = require('express');
const router = express.Router();

const Controller = require('../controllers/formulaunoController');

// PILOTOS
router.get('/pilotos', Controller.getPilotos);

// ESCUDERIAS
router.get('/escuderias', Controller.getEscuderias);

// CIRCUITOS
router.get('/circuitos', Controller.getCircuitos);

// CARRERAS
router.get('/carreras', Controller.getCarreras);

// RESULTADOS DE UNA CARRERA
router.get('/carreras/:id/resultados', Controller.getResultadosCarrera);

// PREDICCIONES
router.get('/predicciones', Controller.getPrediccion);

module.exports = router;