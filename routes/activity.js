const express = require('express');
const connection = require('../connection');
const router = express.Router();
const FCM = require('fcm-node');
require('dotenv').config();
const admin = require("firebase-admin");


router.post('/get_activity_by_curse', (req, res) => {
    const user = req.body;
    query = "SELECT * FROM usuario,inscrito,actividad,curso WHERE usuario.id = inscrito.id_est AND inscrito.id_curso = actividad.id_curso AND curso.id_curso= actividad.id_curso AND inscrito.id_est=?";
    connection.query(query,[user.id_est],(err, results) => {
        if (!err) {
            return res.status(200).json({results});
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
        }
    })
});
router.post('/add', async (req, res) => {
    const data = req.body;
    const insertQuery = "INSERT INTO actividad(id_curso, nombre_act, descripcion, fecha_cr) VALUES (?, ?, ?, ?)";

    connection.query(insertQuery, [data.id_curso, data.nombre_act, data.descripcion, data.fecha_cr], (err, result) => {
        if (err) {
            console.error("Error al insertar actividad:", err);
            return res.status(400).json({ message: "Algo salió mal, por favor vuelva a intentarlo." });
        }
 const tokenQuery = "SELECT DISTINCT usuario.token FROM usuario,inscrito WHERE usuario.id=inscrito.id_est AND usuario.tipo='estudiante' OR usuario.tipo='tutor' AND inscrito.id_curso="+data.id_curso;
   
        // const tokenQuery = `
        //     SELECT DISTINCT usuario.token 
        //     FROM usuario 
        //     INNER JOIN inscrito ON usuario.id = inscrito.id_est 
        //     WHERE (usuario.tipo = 'estudiante' OR usuario.tipo = 'tutor') 
        //     AND inscrito.id_curso = ?
        // `;

        connection.query(tokenQuery, [data.id_curso], async (err, users) => {
            if (err) {
                console.error("Error al obtener tokens:", err);
                return res.status(500).json({ message: "Error al obtener tokens de usuarios." });
            }

            if (users.length === 0) {
                return res.status(200).json({ message: "Actividad insertada, pero no se encontraron tokens para enviar notificaciones." });
            }

            try {
                const mensajes = users
                    .filter(user => user.token)
                    .map(user => ({
                        token: user.token,
                        notification: {
                            title: data.nombre_act,
                            body: data.descripcion,
                        },
                    }));

                const responses = await Promise.all(
                    mensajes.map(msg => admin.messaging().send(msg))
                );

                console.log("Notificaciones enviadas:", responses.length);
                return res.status(200).json({
                    message: `Actividad insertada y ${responses.length} notificaciones enviadas correctamente.`,
                });
            } catch (error) {
                console.error("Error al enviar notificaciones:", error);
                return res.status(500).json({ message: "Error al enviar notificaciones", error });
            }
        });
    });
});

router.patch('/update',(req,res)=>{
    const data = req.body;

    query = "UPDATE actividad SET id_curso=?,nombre_act=?,descripcion=?,fecha_cr=? WHERE id_actividad=?";
    connection.query(query,[data.id_curso,data.nombre_act,data.descripcion,data.fecha_cr,data.id_actividad],(err,result)=>{
        if(!err){
            return res.status(200).json({ message: "Se actualizo correctamente" });
        }else{
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    });
});
router.delete('/delete/:id_actividad',(req,res)=>{
    const id = req.params.id_actividad;
    query = "DELETE FROM actividad WHERE id_actividad=?";
    connection.query(query,[id],(err,result)=>{
        if(!err){
            return res.status(200).json({ message: "Se elimino correctamente" });
        }else{
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        }
    });
});



module.exports = router;