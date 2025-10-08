const express = require('express');
const connection = require('../connection');
const router = express.Router();
const FCM = require('fcm-node')
require('dotenv').config();



//obteniedo la lista dee  todos las tareas de cada curso maestro
router.post('/get_by_course',(req,res)=>{
    const user = req.body;
    //query = "SELECT * FROM inscrito,usuario,curso WHERE inscrito.id_est = usuario.id AND inscrito.id_curso=curso.id_curso AND inscrito.id_curso=?";
    query = "SELECT * FROM inscrito LEFT JOIN usuario ON inscrito.id_est = usuario.id LEFT JOIN curso ON inscrito.id_curso=curso.id_curso LEFT JOIN tarea ON curso.id_curso=tarea.id_curso LEFT JOIN nota_tarea ON inscrito.id_inscrito = nota_tarea.id_inscrito_nt AND tarea.id_tarea = nota_tarea.id_tarea_nt WHERE inscrito.id_curso=? AND tarea.id_tarea=?"
    connection.query(query,[user.id_curso,user.id_tarea],(err, results) => {
        if (!err) {
            return res.status(200).json({results});
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    });
});
//obteniedo la lista dee  todos las tareas de cada curso del estudiante
router.post('/get_by_course_est',(req,res)=>{
    const user = req.body;
    //query = "SELECT * FROM inscrito,usuario,curso WHERE inscrito.id_est = usuario.id AND inscrito.id_curso=curso.id_curso AND inscrito.id_curso=?";
    query = "SELECT * FROM inscrito LEFT JOIN usuario ON inscrito.id_est = usuario.id LEFT JOIN curso ON inscrito.id_curso=curso.id_curso LEFT JOIN tarea ON curso.id_curso=tarea.id_curso LEFT JOIN nota_tarea ON inscrito.id_inscrito = nota_tarea.id_inscrito_nt AND tarea.id_tarea = nota_tarea.id_tarea_nt WHERE inscrito.id_curso=? AND tarea.id_tarea=? AND inscrito.id_est=?"
    connection.query(query,[user.id_curso,user.id_tarea,user.id_est],(err, results) => {
        if (!err) {
            return res.status(200).json({results});
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});

router.post('/add',(req,res)=>{
    const user = req.body;
    query = "SELECT * FROM inscrito WHERE id_est=? AND id_curso=?";
    connection.query(query,[user.id_est,user.id_curso],(err, results)=>{
        if (!err) {
            if(results.length<=0){
                query = "INSERT INTO inscrito(id_est,id_curso,fecha_inscrito) VALUES(?,?,?)";
                connection.query(query,[user.id_est,user.id_curso,user.fecha_inscrito],(err,result)=>{
                    return res.status(200).json({ message: "Se inserto correctamente" });
                })
            }else{
                return res.status(200).json({ message: "Ya existe el estudiante en el curso" });
            }
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});

router.delete('/delete/:id_inscrito', (req, res) => {
    const id = req.params.id_inscrito;
    query = "DELETE FROM inscrito WHERE id_inscrito=?";
    connection.query(query, [id], (err, result) => {
        if (!err) {
            return res.status(200).json({ message: "Se elimino correctamente" });
        } else {
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        }
    });
});
router.post('/add_nota_assignment',(req,res)=>{
    const user = req.body;
    //query = "SELECT * FROM inscrito,usuario,curso WHERE inscrito.id_est = usuario.id AND inscrito.id_curso=curso.id_curso AND inscrito.id_curso=?";
    query = "SELECT * FROM nota_tarea WHERE id_inscrito_nt=? AND id_tarea_nt=?"
    connection.query(query,[user.id_inscrito_nt,user.id_tarea_nt],(err, results) => {
        if (!err) {
            if(results.length<=0){
                query = "INSERT INTO nota_tarea(id_inscrito_nt,id_tarea_nt,descripcion,nota) VALUES(?,?,?,?)";
                connection.query(query,[user.id_inscrito_nt,user.id_tarea_nt,user.descripcion,user.nota],(err,result)=>{
                    gradeNote(user.id_inscrito_nt);
                    return res.status(200).json({ message: "Se inserto correctamente" });
                })
            }else{
                query = "UPDATE nota_tarea SET nota=?,descripcion=? WHERE id_inscrito_nt=? AND id_tarea_nt=?";
                connection.query(query,[user.nota,user.descripcion,user.id_inscrito_nt,user.id_tarea_nt],(err,result)=>{
                    gradeNote(user.id_inscrito_nt)
                    return res.status(200).json({ message: "Se actualizo correctamente" });
                })
            }
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" });
        }
    });
    //al hacer click sobre ese icono me abre el dialog para editar nota
});
function gradeNote(dato){
    const serverKey = process.env.TOKEN_APP
    const fcm = new FCM(serverKey);
    query = "SELECT * FROM usuario,tarea,nota_tarea,inscrito WHERE tarea.id_tarea=nota_tarea.id_tarea_nt AND nota_tarea.id_inscrito_nt = inscrito.id_inscrito AND inscrito.id_est = usuario.id AND nota_tarea.id_inscrito_nt="+dato;
    connection.query(query, (err, rest) => {
        console.log("*******************",rest[0].token);
        const message = {
            notification: {
                title: "Tarea: " +rest[0].nombre,
                body: "Nota: "+rest[0].nota+"/"+rest[0].pondera_nota
            },
            to: rest[0].token
        };
        fcm.send(message, (err, response) => {
            return true;
            //res.end();
        });

        // rest.forEach(element => {
        //     console.log("X ", element.token)
        //     const message = {
        //         notification: {
        //             title: data.nombre,
        //             body: data.descripcion
        //         },
        //         to: element.token
        //     };
        //     fcm.send(message, (err, response) => {
        //         return true;
        //         //res.end();
        //     });
        //     // res.end();

        // });
        //}
    });
}
module.exports = router;