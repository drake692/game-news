CREATE DATABASE IF NOT EXISTS gamenews_db;
USE gamenews_db;

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Noticias
CREATE TABLE IF NOT EXISTS noticias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    copete TEXT,
    contenido TEXT NOT NULL,
    categoria VARCHAR(50),
    fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar noticias iniciales de demostración
INSERT INTO noticias (titulo, copete, contenido, categoria) VALUES
('¡GTA VI retrasa su lanzamiento!', 'Rockstar Games confirma un ajuste en el calendario.', 'La compañía desarrolladora ha anunciado que requerirá más tiempo para pulir la experiencia de juego más esperada de la década.', 'Acción'),
('Nueva consola portátil en camino', 'Se filtran especificaciones de hardware.', 'Rumores apuntan a un nuevo competidor en el mercado de las consolas de mano con potencia de actual generación.', 'Hardware'),
('Anunciado el remake de un clásico', 'El RPG más querido de los 90 vuelve totalmente renovado.', 'Con gráficos en alta definición y un sistema de combate reestructurado, llegará a finales de este año.', 'RPG');
