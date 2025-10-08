const express = require('express');
const connection = require('../connection');
const router = express.Router();
require('dotenv').config();

router.post('/get_activity_by_id', (req, res) => {
    const user = req.body;
    query = "SELECT DISTINCT curso.nombre_curso,curso.id_curso,actividad.id_actividad,actividad.nombre_act,actividad.fecha_cr,actividad.descripcion,usuario.tipo,usuario.id FROM usuario,curso,actividad,tarea WHERE usuario.id = curso.id_maestro AND curso.id_curso = actividad.id_curso AND curso.id_maestro= ?";
    connection.query(query, [user.id_maestro], (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});
router.post('/get_by_id_maestro', (req, res) => {
    const user = req.body;
    query = "SELECT * FROM curso WHERE id_maestro = ?";
   // query = "SELECT * FROM curso,usuario WHERE curso.id_maestro= usuario.id AND curso.id_maestro = ?"
    connection.query(query, [user.id_maestro], (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});
//get curso por estudiante
router.post('/get_by_id_estudiante', (req, res) => {
    const user = req.body;
   // query = "SELECT * FROM inscrito,curso WHERE inscrito.id_curso=curso.id_curso AND inscrito.id_est=?";
    query = "SELECT curso.id_curso,curso.nombre_curso,curso.id_maestro FROM inscrito,curso WHERE inscrito.id_curso=curso.id_curso AND inscrito.id_est=?";
    connection.query(query, [user.id_est], (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});
router.post('/get_task_by_id', (req, res) => {
    const user = req.body;
    query = "SELECT curso.nombre_curso,curso.id_curso,tarea.id_tarea,tarea.nombre,tarea.pondera_nota,tarea.fecha_entrega,tarea.descripcion,usuario.tipo,usuario.id FROM usuario,curso,tarea WHERE usuario.id = curso.id_maestro AND curso.id_curso = tarea.id_curso AND curso.id_maestro= ?";
    connection.query(query, [user.id_maestro], (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});
//OBTENIENDO TAREAS POR CURSO DE CADA MAESTRO
router.post('/get_task_by_id_course', (req, res) => {
    const user = req.body;
    query = "SELECT curso.id_curso,tarea.id_tarea,tarea.nombre,tarea.pondera_nota,tarea.fecha_entrega,tarea.descripcion,usuario.tipo,usuario.id FROM usuario,curso,tarea WHERE usuario.id = curso.id_maestro AND curso.id_curso = tarea.id_curso AND curso.id_maestro= ? AND curso.id_curso=?";
    connection.query(query, [user.id_maestro, user.id_curso], (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
    })
});
//OBTENIENDO TAREAS POR CURSO DE CADA ESTUDIANTE
router.post('/get_task_by_id_course_est', (req, res) => {
    const user = req.body;
    query = "SELECT * FROM inscrito,curso,tarea WHERE inscrito.id_curso=curso.id_curso AND curso.id_curso=tarea.id_curso AND inscrito.id_est=? AND curso.id_curso=?;";
    connection.query(query, [user.id_est, user.id_curso], (err, results) => {
        if (!err) {
            if (results.length <= 0) {
                return res.status(401).json({ message: "No hay datos" })
            }else{
                return res.status(200).json({ results });
            }
            
        } else{
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a intentar" })
        }
            
           
        
    })
});
router.post('/add', (req, res) => {
    const data = req.body;
    query = "INSERT INTO curso(nombre_curso,id_maestro) VALUES(?,?)";
    connection.query(query, [data.nombre_curso, data.id_maestro], (err, result) => {
        if (!err) {
            return res.status(200).json({ message: "Se creo el curso correctamente" });
        } else {
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a intentar" });
        }
    });
});
router.post('/update', (req, res) => {
    const data = req.body;
    query = "UPDATE curso SET nombre_curso=? WHERE id_curso=?";
    connection.query(query, [data.nombre_curso, data.id_curso], (err, result) => {
        if (!err) {
            return res.status(200).json({ message: "Se actualizo correctamente" });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    });
});
router.delete('/delete/:id_course', (req, res) => {
    const id = req.params.id_course;
    query = "DELETE FROM curso WHERE id_curso=?";
    connection.query(query, [id], (err, result) => {
        if (!err) {
            return res.status(200).json({ message: "Se elimino correctamente" });
        } else {
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        }
    });
});

const FCM = require('fcm-node')
//let datas = ["ffpyzVnsTTK_e3IVJ9DF3b:APA91bHgRO-kGq-Y6ZSkcXsODQp5FLi8eejsC02oXW3JJSdqydxNjvIBb1_a2LKLHdt1kW3Gyzj96Tew1-8TuGEYNjKlEYy8i2CQZzVgpsUO6s3XxTfN9pVOP182m4Ui--4p13XXEN5k","efk5m9XFSnyBCCmoc-z347:APA91bFzsXUK1MQIfMhQwWupGMSsXLYbwO52RxG8qcZXWOJvPneX3sracWKsogmxzWs50ZPtHXJmnCWCrHptTK5ilAFXEK9n_OJwmGassQ3w4-7AkWnWqETfi3JlM3VYqCH9qt38dp7j"];


//ESTO ESTA POR DEMAS NO SE ESTA USANDO
router.post('/send', (req, res,next) => {
    const datos=req.body;
    const serverKey = process.env.TOKEN_APP;
    const fcm = new FCM(serverKey);
   // console.log("token ",datos.token_device)
/*
    const datosPara = [
        { campo1: 'cy33rSxfT_atPq_4QA1J7l:APA91bHx5qX_JBI1LYASTAEdKC5cK3svMHUieottBQM8vTWJisPRv-RRXCAe5_Eva1o-qhpUPBS_P5ke5RaJlExwADpmxTJx_cqTqNzr8dnJFhN1sRH1mMNsWfuO6WRalKM8fY3ZqWou' },
        { campo1: 'fgTtclGNTEGzpJb88Bowqs:APA91bGL4OFHWamfZs2A4DMYJ0aR9hKjGCJkhGg9K2NNnsERbgq-Eic9QHXOqywU8zC8RSkWiMK06aMGtKWMj4ZAt7BRn6HmoXN5XYltuIhD9U5WvvV0dRxfQd0czUOrBV2t-yBhAVHX' },
         { campo1: 'fgTtclGNTEGzpJb88Bowqs:APA91bGL4OFHWamfZs2A4DMYJ0aR9hKjGCJkhGg9K2NNnsERbgq-Eic9QHXOqywU8zC8RSkWiMK06aMGtKWMj4ZAt7BRn6HmoXN5XYltuIhD9U5WvvV0dRxfQd0czUOrBV2t-yBhAVHX' },
        // Agrega más datos según sea necesario
      ];*/
    query = "SELECT usuario.token FROM usuario,inscrito WHERE usuario.id=inscrito.id_est AND usuario.tipo='estudiante' AND inscrito.id_curso=?"
    connection.query(query, [datos.id_curso], (err, rest) => {
        //console.log("RESTTTT ",rest)
      //  if (!err) {
            //  var da = JSON.stringify(rest);
            // console.log(da)
            rest.forEach(element => {
                console.log("X ",element.token)
                const message = {
                    notification: {
                        title: datos.title,
                        body: datos.description
                    },
                    to: element.token
                    //to: "cy33rSxfT_atPq_4QA1J7l:APA91bHx5qX_JBI1LYASTAEdKC5cK3svMHUieottBQM8vTWJisPRv-RRXCAe5_Eva1o-qhpUPBS_P5ke5RaJlExwADpmxTJx_cqTqNzr8dnJFhN1sRH1mMNsWfuO6WRalKM8fY3ZqWou",
                    //to: "fgTtclGNTEGzpJb88Bowqs:APA91bGL4OFHWamfZs2A4DMYJ0aR9hKjGCJkhGg9K2NNnsERbgq-Eic9QHXOqywU8zC8RSkWiMK06aMGtKWMj4ZAt7BRn6HmoXN5XYltuIhD9U5WvvV0dRxfQd0czUOrBV2t-yBhAVHX",
                };
                fcm.send(message, (err, response) => {
                    return true;
                    //res.end();
                });
                // res.end();

            });
        //}
    });
   res.end();
   next();
    /*
    
    const message = {
        notification: {
            title: "Hola Pendejos esta es una nueva tarea",
            body: 'Este es el cuerpo de la tarea'
        },
        to:datos.token_device
        //to: "cy33rSxfT_atPq_4QA1J7l:APA91bHx5qX_JBI1LYASTAEdKC5cK3svMHUieottBQM8vTWJisPRv-RRXCAe5_Eva1o-qhpUPBS_P5ke5RaJlExwADpmxTJx_cqTqNzr8dnJFhN1sRH1mMNsWfuO6WRalKM8fY3ZqWou",
        //to: "fgTtclGNTEGzpJb88Bowqs:APA91bGL4OFHWamfZs2A4DMYJ0aR9hKjGCJkhGg9K2NNnsERbgq-Eic9QHXOqywU8zC8RSkWiMK06aMGtKWMj4ZAt7BRn6HmoXN5XYltuIhD9U5WvvV0dRxfQd0czUOrBV2t-yBhAVHX",
    };
    fcm.send(message, (err, response) => {
        if (err) {
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        } else {
            return res.status(200).json({ message: "Se elimino correctamente" });

        }
    });






// Datos a insertar (puedes modificar según tus necesidades)
const datosParaInsertar = [
    { campo1: 'valor1', campo2: 'valor2' },
    { campo1: 'valor3', campo2: 'valor4' },
    // Agrega más datos según sea necesario
  ];
  
  // Bucle para insertar datos
  datosParaInsertar.forEach(datos => {
    query = "INSERT INTO tu_tabla SET ?";
    connection.query(query, datos, (error, results) => {
      if (error) {
        console.error(error);
      } else {
        console.log('Datos insertados correctamente:', results);
      }
    });
  });*/







});
/**
 *  datas.forEach(element => {
        const message = {
            notification: {
                title: "Hola Pendejos esta es una nueva tarea",
                body: 'Este es el cuerpo de latarea'
            },
            to:element
            //to: "ffpyzVnsTTK_e3IVJ9DF3b:APA91bHgRO-kGq-Y6ZSkcXsODQp5FLi8eejsC02oXW3JJSdqydxNjvIBb1_a2LKLHdt1kW3Gyzj96Tew1-8TuGEYNjKlEYy8i2CQZzVgpsUO6s3XxTfN9pVOP182m4Ui--4p13XXEN5k",
            //to: "efk5m9XFSnyBCCmoc-z347:APA91bFzsXUK1MQIfMhQwWupGMSsXLYbwO52RxG8qcZXWOJvPneX3sracWKsogmxzWs50ZPtHXJmnCWCrHptTK5ilAFXEK9n_OJwmGassQ3w4-7AkWnWqETfi3JlM3VYqCH9qt38dp7j",
        }; 
        fcm.send(message, (err, response) => {
        if (err) {
            return res.status(400).json({ message: "Algo salio mal por favor vuelva a ingresar" });
        } else {
            return res.status(200).json({ message: "Se elimino correctamente" });

        }
    });
    });
 */

//var admin = require('firebase-admin');
//var serviceAccount = require('path/to/serviceAccountKey.json');
//var mesageSend = admin.messaging()

/*
var admin = require("firebase-admin");

var serviceAccount = require("./../ue-ai-712e1-firebase-adminsdk-t8x0i-d7b3775d71.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://ue-ai-712e1-default-rtdb.firebaseio.com"
});

  
  
  
  
  router.post("/send", (req, res)=> {
    const receivedToken = req.body.fcmToken;
    
    const message = {
      notification: {
        title: "Notif",
        body: 'This is a Test Notification'
      },
      token: "ffpyzVnsTTK_e3IVJ9DF3b:APA91bHgRO-kGq-Y6ZSkcXsODQp5FLi8eejsC02oXW3JJSdqydxNjvIBb1_a2LKLHdt1kW3Gyzj96Tew1-8TuGEYNjKlEYy8i2CQZzVgpsUO6s3XxTfN9pVOP182m4Ui--4p13XXEN5k",
    };
    
    
    
    
  });

//$env:GOOGLE_APPLICATION_CREDENTIALS="C:\xampp\htdocs\api_ueai\ue-ai-712e1-firebase-adminsdk-t8x0i-d7b3775d71.json"

//npm install firebase-admin --save

/*router.post('/send', (req, res) => {
    const receivedToken = req.body.fcmToken;
    const message = {
        notification: {
            title: "Notificacion XXX",
            body: 'Esta es la notificacion'
        },
        token: "123456"
    };
    getMessaging()
        .send(message)
        .then((response) => {
            res.status(200).json({
                message: "Successfully send",
                token: receivedToken
            });
            console.log("SUCCESSFULLY SENT MESSAGE: ", response)
        })
        .cath((error) => {
            res.status(400);
            res.send(error);
            console.log("Error sendong message")
        });
});*/

module.exports = router;