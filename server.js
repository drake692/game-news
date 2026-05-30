const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// LEER PORT DEL SERVIDOR DE INTERNET O USAR 3000 LOCAL
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// CONEXIÓN DINÁMICA (Local o Internet)
const db = mysql.createConnection(process.env.DATABASE_URL || {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'gamenews_db'
});

db.connect((err) => {
    if (err) {
        console.error('Error de conexión:', err.message);
        return;
    }
    console.log('Conectado exitosamente a la base de datos');
});

// ... (Todo el resto de tus rutas API/registrar/login se quedan exactamente igual) ...

// Cambiar la última línea para usar la variable PORT
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
