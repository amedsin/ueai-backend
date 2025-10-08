const express = require('express');
const connection = require('../connection');
const router = express.Router();


const Jimp = require("jimp");
const fs = require("fs");



//const bodyParser = require('body-parser')
/*

router.get(bodyParser.urlencoded({extended:true,parameterLimit:100000,limit:"500mb"}));
router.get(bodyParser.json())*/



router.post('/get', (req, res) => {
    query = "SELECT * FROM usuario";
    connection.query(query, (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
        }
    })
});

//DEBEMOS EDITAR ESTA PARTE YA QUE DEBEMOS MOST6RATR SOLO LOS ESTUDIABTES QUE NO ESTAN INSCRITOS EN EL CURSO
router.post('/getEstudent', (req, res) => {
    query = "SELECT * FROM usuario WHERE tipo='estudiante'";
    connection.query(query, (err, results) => {
        if (!err) {
            return res.status(200).json({ results });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
        }
    })
});
router.post('/getEstudentTutor', (req, res) => {
    const users = req.body;
    query = "SELECT * FROM usuario WHERE ci=?";
    connection.query(query,[users.ci],(err, results) => {
        if (!err) {
            return res.status(200).json(results[0]);
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
        }
    })
});
router.post('/getByEst', (req, res) => {
    query = "SELECT * FROM usuario WHERE tipo = 'est'";
    connection.query(query, (err, results) => {
        if (!err) {
            return res.status(200).json(results);
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
        }
    })
});
router.post('/loginget', (req, res) => {
    const users = req.body;
    console.log("user ", users.correo);
    query = "SELECT * FROM usuario WHERE correo=?";
    connection.query(query, [users.correo], (err, results) => {
        if (!err) {
            if (results.length <= 0 || results[0].password != users.password) {
                return res.status(401).json({ message: "Usuario o contraseña incorrecto" });
            } else {
                if (results[0].password == users.password) {

                    return res.status(200).json(results[0]);
                } else {
                    return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
                }
            }
        }else{
            return res.status(500).json(err);
        }
    })
});
router.post('/login', (req, res) => {
    const users = req.body;
    console.log("user ", users.correo);
    query = "SELECT * FROM usuario WHERE correo=?";
    connection.query(query, [users.correo], (err, results) => {
        if (!err) {
            if (results.length <= 0 || results[0].password != users.password) {
                return res.status(401).json({ message: "Usuario o contraseña incorrecto" });
            } else {
                if (results[0].password == users.password) {

                    return res.status(200).json(results[0]);
                } else {
                    return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" })
                }
            }
        }else{
            return res.status(500).json(err);
        }
    })
});
// router.post('/loginget', (req, res) => {
//     const users = req.body;
//     console.log("user ", users.email," Pass ",users.password);
//     query = "SELECT * FROM usuario";
//     data = {
//         email:"jfniganez@gmail.com",
//         password:"123456"
//     }
    
//         if (data) {
//             console.log(data)
//             return res.status(200).json(data);
//         }else{
//             return res.status(500).json("Error");
//         }
//     }
// )
   

router.post('/signup', (req, res) => {
    
    const users = req.body;
    console.log("user ", users);
    query = "SELECT correo,password FROM usuario WHERE correo=?";
    connection.query(query, [users.correo], (err, results) => {
        if (!err) {
            if (results.length <= 0) {
                query = "INSERT INTO usuario(nombres,ap_paterno,ap_materno,ci,foto,correo,password,fecha,tipo,id_tutor,token) VALUES(?,?,?,?,'foto',?,?,?,?,null,?)";
                connection.query(query, [users.nombres, users.ap_paterno, users.ap_materno, users.ci, users.correo, users.password, users.fecha, users.tipo,users.token], (err, results) => {
                    if (!err) {

                        return res.status(200).json({ message: "Successfully Registered" });

                    } else {
                        return res.status(500).json(err);
                    }
                });



            } else {
                return res.status(400).json({ message: "Email Already Exist. " });
            }
        }
        else {
            return res.status(500).json(err);
        }
    })
});
router.patch('/updateImage', (req, res) => {

    const data = req.body;
    let img_url = Date.now() + '.jpg';
    console.log("Nombre de imagen ",data.nameImage);
    query = "UPDATE usuario SET foto=? WHERE id=?";
    connection.query(query, [data.nameImage, data.id], (err, result) => {
        if (!err) {

            if (fs.existsSync("./images/" + data.foto)) {
                // Eliminar el archivo
                fs.unlinkSync("./images/" + data.foto);
                console.log('Imagen eliminada con éxito.');
              } else {
                console.log('El archivo no existe.');
              }

              const buffer = Buffer.from(data.base64Image, "base64");
           
            Jimp.read(buffer, (err, res) => {
                if (err) throw new Error(err);
                
                res.quality(5).write("./images/" + data.nameImage);
            });
            return res.status(200).json({img_url});
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    });
});
router.patch('/updateData', (req, res) => {

    const data = req.body;
    console.log("=== ",data.datosRecev," ",data.datochange)
    query = "UPDATE usuario SET "+data.datosRecev+"=? WHERE id=?";
    connection.query(query, [data.datochange,data.id], (err, result) => {
        if (!err) {
            return res.status(200).json({ message: "Actualizado correctamente" });
        } else {
            return res.status(400).json({ message: "Algo Salio mal por favor vuelva a ingresar" });
        }
    });
});
module.exports = router;