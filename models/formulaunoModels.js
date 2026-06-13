const db = require('../config/db');

const FormulaUnoModel = {

    // PILOTOS SIN REPETIR
    getAllPilotos: async () => {
        const [rows] = await db.query(`
            SELECT 
                MIN(id_piloto) AS id_piloto,
                nombre,
                apellido,
                MIN(ref_piloto) AS ref_piloto,
                MIN(numero) AS numero,
                MIN(codigo) AS codigo,
                MIN(fecha_nacimiento) AS fecha_nacimiento,
                MIN(nacionalidad) AS nacionalidad,
                MIN(url) AS url
            FROM pilotos
            GROUP BY nombre, apellido
            ORDER BY apellido ASC, nombre ASC
        `);

        return rows;
    },

    // ESCUDERIAS
    getAllEscuderias: async () => {
        const [rows] = await db.query(`
            SELECT 
                id_escuderia,
                ref_escuderia,
                nombre,
                nacionalidad,
                url
            FROM escuderias
            ORDER BY nombre ASC
        `);

        return rows;
    },

    // CIRCUITOS / PISTAS
    getAllCircuitos: async () => {
        const [rows] = await db.query(`
            SELECT 
                id_circuito,
                nombre,
                ciudad,
                pais
            FROM circuitos
            ORDER BY nombre ASC
        `);

        return rows;
    },

    // CARRERAS / CALENDARIO CON CIRCUITO
    getAllCarreras: async () => {
        const [rows] = await db.query(`
            SELECT 
                c.id_carrera,
                c.anio,
                c.ronda,
                c.nombre,
                c.fecha,
                c.time_str,
                c.url,
                ci.nombre AS circuito,
                ci.ciudad,
                ci.pais
            FROM carreras c
            INNER JOIN circuitos ci
                ON c.id_circuito = ci.id_circuito
            ORDER BY c.anio DESC, c.ronda ASC
        `);

        return rows;
    },

    // RESULTADOS DE UNA CARRERA
    getResultadosCarrera: async (idCarrera) => {
        const [rows] = await db.query(`
            SELECT
                r.posicion_orden,
                r.posicion_texto,
                r.numero,
                r.parrilla_salida,
                r.vueltas,
                r.tiempo_total,
                r.puntos,
                r.tiempo_vuelta_rapida,

                p.id_piloto,
                CONCAT(p.nombre, ' ', p.apellido) AS piloto,
                p.nacionalidad AS nacionalidad_piloto,

                e.id_escuderia,
                e.nombre AS escuderia,

                es.estatus AS estado_final

            FROM resultados r

            INNER JOIN pilotos p
                ON r.id_piloto = p.id_piloto

            INNER JOIN escuderias e
                ON r.id_escuderia = e.id_escuderia

            LEFT JOIN estatus es
                ON r.id_estatus = es.id_estatus

            WHERE r.id_carrera = ?

            ORDER BY r.posicion_orden ASC
        `, [idCarrera]);

        return rows;
    },

    // PREDICCIÓN PILOTO + CIRCUITO
    getPrediccion: async (idPiloto, idCircuito) => {
        const [[piloto]] = await db.query(`
            SELECT 
                id_piloto,
                CONCAT(nombre, ' ', apellido) AS piloto,
                nacionalidad
            FROM pilotos
            WHERE id_piloto = ?
        `, [idPiloto]);

        const [[circuito]] = await db.query(`
            SELECT 
                id_circuito,
                nombre AS circuito,
                ciudad,
                pais
            FROM circuitos
            WHERE id_circuito = ?
        `, [idCircuito]);

        const [[globalStats]] = await db.query(`
            SELECT
                COUNT(*) AS carreras_totales,
                SUM(CASE WHEN r.posicion_orden = 1 THEN 1 ELSE 0 END) AS victorias,
                AVG(r.posicion_orden) AS promedio_posicion,
                AVG(r.puntos) AS promedio_puntos,
                SUM(CASE WHEN r.posicion_texto = 'R' THEN 1 ELSE 0 END) AS retiros
            FROM resultados r
            WHERE r.id_piloto = ?
        `, [idPiloto]);

        const [[circuitStats]] = await db.query(`
            SELECT
                COUNT(*) AS carreras_en_circuito,
                SUM(CASE WHEN r.posicion_orden = 1 THEN 1 ELSE 0 END) AS victorias_en_circuito,
                AVG(r.posicion_orden) AS promedio_posicion_circuito,
                AVG(r.puntos) AS promedio_puntos_circuito,
                SUM(CASE WHEN r.posicion_texto = 'R' THEN 1 ELSE 0 END) AS retiros_circuito
            FROM resultados r
            INNER JOIN carreras c
                ON r.id_carrera = c.id_carrera
            WHERE r.id_piloto = ?
              AND c.id_circuito = ?
        `, [idPiloto, idCircuito]);

        return {
            piloto,
            circuito,
            globalStats,
            circuitStats
        };
    }

};

module.exports = FormulaUnoModel;