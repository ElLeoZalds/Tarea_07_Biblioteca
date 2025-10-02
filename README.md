# 📚 Tarea 07 - Biblioteca

Este proyecto es una API REST básica para gestionar libros en una biblioteca. Permite realizar operaciones CRUD (Crear, Leer, Actualizar y Eliminar) utilizando Node.js, Express y MySQL.

## 🚀 1. Clonar repositorio 
```
git clone https://github.com/ElLeoZalds/Tarea_06_Biblioteca.git
cd Tarea_06_Biblioteca
```

## 💾 2. Restaurar la Base de Datos 
```sql
CREATE DATABASE biblioteca;
USE biblioteca;

CREATE TABLE libros (
	id			INT AUTO_INCREMENT PRIMARY KEY,
    titulo		VARCHAR(100) NOT NULL,
    autor		VARCHAR(100) NOT NULL,
    numpaginas 	INT(255) NOT NULL,
    categoria	VARCHAR(100) NOT NULL
)ENGINE = INNODB;
```

## 🔧 3. Abrir el proyecto _biblioteca_ en Visual Studio Code usando por ejemplo el comando: 
```
code .
```

## ⬇️ 4. Para ejecutar la instalación de las dependencias requeridas en el **package.json** abrir la terminal **CTRL + Ñ** y escribir: 
```
npm install
```
## ⚙️ 5. Configurar el archivo .env 
```js
DB_HOST     = localhost
DB_USER     = tu_usuario
DB_PASSWORD = tu_contraseña
DB_NAME     = biblioteca
PORT        = 3000
```

## 💻 6. Instalar e iniciar el servidor con _nodemon_ 

```
npm install -g nodemon
nodemon server
```

📬 Probar la API

Puedes utilizar Postman, ThunderClient u otro cliente REST para probar los siguientes endpoints:

| Método | Ruta          | Qué hace                        |
| ------ | ------------- | ------------------------------- |
| GET    | `/libros`     | Trae todos los libros           |
| GET    | `/libros/:id` | Trae un libro específico por ID |
| POST   | `/libros`     | Crea un libro nuevo             |
| PUT    | `/libros/:id` | Actualiza un libro existente    |
| DELETE | `/libros/:id` | Borra un libro por su ID        |

## 🧑‍💻 Autor
```
https://github.com/ElLeoZalds 
```