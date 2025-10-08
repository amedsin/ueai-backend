const express = require('express');
const connection = require('../connection');
const router = express.Router();
require('dotenv').config();

const admin = require("firebase-admin");
const serviceAccount = process.env.GOOGLE_APPLICATION_CREDENTIALS
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});



// router.post("/token", async (req, res) => {
//  // const { token, title, body } = req.body;

// //   if (!token || !title || !body) {
// //     return res.status(400).json({ message: "Faltan campos obligatorios" });
// //   }

//   const message = {
//     token: "ezohGSsyRgiFQl7WOy4AWa:APA91bG1uKxVz37nKZ5RTgGgfniKi3dFDSpkcOvvarL9IbZIMzPtgPX9new9qdyISergmjNM0Or62ht27F1C8tF46G6w9mgtDrmBUOMnoFSk7r45iNu1kW0",
    
//     notification: {
//       title: "title",
//       body: "body",
//     },
//   };

//   try {
//     const response = await admin.messaging().send(message);
//     console.log("Notificación enviada:", response);
//     res.status(200).json({ message: "Notificación enviada correctamente", response });
//   } catch (error) {
//     console.error(" Error al enviar notificación:", error.errorInfo || error);
//     res.status(500).json({ message: "Error al enviar notificación", error });
//   }
// });

module.exports = router;
