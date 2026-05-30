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

// CONEXIÓN DINÁMICA CONFIGURADA (Solución para Aiven + XAMPP)
let db;

if (process.env.DATABASE_URL) {
    // Configuración con certificado SSL obligatorio para internet (Aiven)
    db = mysql.createConnection({
        uri: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false // Permite la conexión segura sin descargar archivos .pem adicionales
        }
    });
} else {
    // Configuración por defecto para tu XAMPP local
    db = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'gamenews_db'
    });
}

db.connect((err) => {
    if (err) {
        console.error('Error de conexión:', err.message);
        return;
    }
    console.log('Conectado exitosamente a la base de datos');
});

// API: Obtener las noticias para la página principal
app.get('/api/noticias', (req, res) => {
    db.query('SELECT * FROM noticias ORDER BY fecha_publicacion DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// API: Registro de Usuarios
app.post('/api/registrar', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // Encriptar contraseña antes de guardarla
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const query = 'INSERT INTO usuarios (username, email, password) VALUES (?, ?, ?)';
        db.query(query, [username, email, hashedPassword], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.send('<h2>El usuario o el correo ya están registrados. <a href="/register.html">Volver a intentar</a></h2>');
                }
                return res.status(500).send('<h2>Error en el registro.</h2>');
            }
            // Redirige al login tras un registro exitoso
            res.redirect('/login.html');
        });
    } catch {
        res.status(500).send('<h2>Error interno del servidor.</h2>');
    }
});

// API: Inicio de Sesión
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    
    const query = 'SELECT * FROM usuarios WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) return res.status(500).send('<h2>Error en el servidor.</h2>');
        if (results.length === 0) return res.send('<h2>Usuario no encontrado. <a href="/login.html">Intentar de nuevo</a></h2>');

        const usuario = results[0]; // Corrección para leer correctamente el primer registro encontrado
        const loginValido = await bcrypt.compare(password, usuario.password);
        
        if (loginValido) {
            // Envía un parámetro en la URL para saludar al usuario en el inicio
            res.redirect(`/?user=${encodeURIComponent(usuario.username)}`);
        } else {
            res.send('<h2>Contraseña incorrecta. <a href="/login.html">Intentar de nuevo</a></h2>');
        }
    });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
