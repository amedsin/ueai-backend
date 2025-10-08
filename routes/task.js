const express = require('express');
const connection = require('../connection');
const router = express.Router();
const FCM = require('fcm-node')
require('dotenv').config();

const admin = require("firebase-admin");


router.post('/get_task_by_id', (req, res) => {
    const user = req.body;
    //query = "SELECT * FROM usuario,inscrito,tarea,curso WHERE usuario.id = inscrito.id_est AND inscrito.id_curso = tarea.id_curso AND curso.id_curso=tarea.id_curso AND inscrito.id_est = ?";
    query = "SELECT curso.nombre_curso,curso.id_curso,tarea.id_tarea,tarea.nombre,tarea.pondera_nota,tarea.fecha_entrega,tarea.descripcion,usuario.tipo,usuario.id FROM usuario,inscrito,tarea,curso WHERE usuario.id = inscrito.id_est AND inscrito.id_curso = tarea.id_curso AND curso.id_curso=tarea.id_curso AND inscrito.id_est = ?";
    connection.query(query,[user.id_est],(err, results) => {
        if (!err) {
            return res.status(200).json({results});
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    })
});

router.patch('/update',(req,res)=>{
    const data = req.body;
    console.log("===> ",data);
    query = "UPDATE tarea SET id_curso=?,nombre=?,descripcion=?,pondera_nota=?,fecha_entrega=? WHERE id_tarea=?";
    connection.query(query,[data.id_curso,data.nombre,data.descripcion,data.pondera_nota,data.fecha_entrega,data.id_tarea],(err,result)=>{
        if(!err){
            return res.status(200).json({ message: "Se actualizo correctamente" });
        }else{
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    });
});



//const serviceAccount = process.env.GOOGLE_APPLICATION_CREDENTIALS
// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });



router.post('/add', async (req, res) => {
    const data = req.body;
    console.log(data.id_curso, data.nombre, data.descripcion, data.pondera_nota, data.fecha_entrega);
    query = "INSERT INTO tarea(id_curso,nombre,descripcion,pondera_nota,fecha_entrega) VALUES(?,?,?,?,?)";
    connection.query(query,[data.id_curso,data.nombre,data.descripcion,data.pondera_nota,data.fecha_entrega],(err,result)=>{
         const tokenQuery = "SELECT DISTINCT usuario.token FROM usuario,inscrito WHERE usuario.id=inscrito.id_est AND usuario.tipo='estudiante' OR usuario.tipo='tutor' AND inscrito.id_curso="+data.id_curso;

    connection.query(tokenQuery, [data.id_curso], async (err, results) => {
        if (err) {
            console.error("Error al obtener tokens:", err);
            return res.status(500).json({ message: "Error al obtener tokens de usuarios." });
        }

        if (results.length === 0) {
            return res.status(200).json({ message: "Tarea insertada, pero no se encontraron tokens para enviar notificaciones." });
        }

        try {
            // Crear mensajes
            const mensajes = results
                .filter(user => user.token) // Evita tokens null o vacíos
                .map(user => ({
                    token: user.token,
                    notification: {
                        title: "Nueva tarea asignada",
                        body: `Se ha asignado la tarea: ${data.nombre}`,
                    },
                }));

            // Enviar todas las notificaciones en paralelo
            const responses = await Promise.all(
                mensajes.map(msg => admin.messaging().send(msg))
            );

            console.log("Notificaciones enviadas:", responses.length);
            return res.status(200).json({
                message: `Tarea insertada y ${responses.length} notificaciones enviadas correctamente.`,
            });
        } catch (error) {
            console.error("Error al enviar notificaciones:", error);
            return res.status(500).json({ message: "Error al enviar notificaciones", error });
        }
    });

    });

   
});


router.delete('/delete/:id_task',(req,res)=>{
    const id = req.params.id_task;
    query = "DELETE FROM tarea WHERE id_tarea=?";
    connection.query(query,[id],(err,result)=>{
        if(!err){
            return res.status(200).json({ message: "Se elimino correctamente" });
        }else{
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        }
    });
});
module.exports = router;