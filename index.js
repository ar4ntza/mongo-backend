const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// configuración de la aplicación
const app = express();
app.use(cors());
app.use(express.json());

//metodos a emplear
//get, post, put, delete

//ruta por defecto
app.get('/', (req, res) =>{
    res.send('servidor funcionando correctamente');
});

// importar rutas
const userRoute = require('./routes/user.route');
// usar rutas
app.use('/api/users', userRoute);

// conexion a la base de datos y arranque del srvidor
mongoose.connect('mongodb+srv://ar4ntzagarcia_db_user:VUZY8AcqX9mRCxem@lenguajes.6uhhosc.mongodb.net/?appName=lenguajes')
.then(() => {
    console.log('conexion db exitosa');
    app.listen(3000, () =>{
        console.log('conexion db en 3000');
    });
})
.catch(err => {
    console.error('error al cargar db: ', err);
});