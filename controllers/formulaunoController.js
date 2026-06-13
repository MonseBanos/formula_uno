const Model = require('../models/formulaunoModels');

// PILOTOS
const getPilotos = async (req, res) => {
    try {
        const pilotos = await Model.getAllPilotos();
        res.json(pilotos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ESCUDERIAS
const getEscuderias = async (req, res) => {
    try {
        const escuderias = await Model.getAllEscuderias();
        res.json(escuderias);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CIRCUITOS
const getCircuitos = async (req, res) => {
    try {
        const circuitos = await Model.getAllCircuitos();
        res.json(circuitos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// CARRERAS
const getCarreras = async (req, res) => {
    try {
        const carreras = await Model.getAllCarreras();
        res.json(carreras);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// RESULTADOS DE UNA CARRERA
const getResultadosCarrera = async (req, res) => {
    try {
        const { id } = req.params;
        const resultados = await Model.getResultadosCarrera(id);

        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PREDICCIONES
const getPrediccion = async (req, res) => {
    try {
        const { idPiloto, idCircuito } = req.query;

        const datos = await Model.getPrediccion(
            idPiloto,
            idCircuito
        );

        const victorias =
            Number(datos.globalStats.victorias || 0);

        const carreras =
            Number(datos.globalStats.carreras_totales || 1);

        const promedioPosicion =
            Number(datos.globalStats.promedio_posicion || 20);

        const victoriasCircuito =
            Number(datos.circuitStats.victorias_en_circuito || 0);

        const carrerasCircuito =
            Number(datos.circuitStats.carreras_en_circuito || 1);

        let probabilidad = 0;

        probabilidad += (victorias / carreras) * 50;

        probabilidad +=
            (victoriasCircuito / carrerasCircuito) * 30;

        probabilidad +=
            ((20 - promedioPosicion) / 20) * 20;

        probabilidad = Math.max(
            1,
            Math.min(99, probabilidad * 100)
        );

        res.json({
            piloto: datos.piloto,
            circuito: datos.circuito,
            probabilidad_ganar:
                probabilidad.toFixed(2) + "%"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

module.exports = {
    getPilotos,
    getEscuderias,
    getCircuitos,
    getCarreras,
    getResultadosCarrera,
    getPrediccion
};