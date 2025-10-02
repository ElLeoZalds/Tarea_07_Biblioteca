//Acceso a la DB mysql/promise
const db = require("../config/db");

//Métodos exportados
/**
 * Creamos la exportación al crear el producto, tipo flecha, es asincrono porque tiene que esperar los tiempos.
 * req es la solicitud del usuario y res es la respuesta del programa
 **/
//Crear
exports.crearLibros = async (req, res) => {
  //1. Recepcionar los datos
  const { titulo, autor, numpaginas, categoria } = req.body;

  //2. Validación backend
  if (!titulo && !autor && !numpaginas && !categoria) {
    return res.status(400).json({ mensaje: "Falta completar los campos" });
  }

  //3. Estructura de la consulta ... "? = comodin" (tiene un índice, similar a un array)
  const sql =
    "INSERT INTO libros (titulo, autor, numpaginas, categoria) VALUES (?, ?, ?, ?)";

  //4. Transacción
  try {
    //5. Ejecutamos la consulta
    const [result] = await db.query(sql, [titulo, autor, numpaginas, categoria]);

    //6. Entregar el resultado
    res.status(201).json({
      id: result.insertId,
      mensaje: "Registrado correctamente",  
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: "Error interno del sevidor" });
  }
};

//Listar
exports.obtenerLibros = async (req, res) => {
  const sql = "SELECT id, titulo, autor, numpaginas, categoria FROM libros";

  try {
    //Deserialización
    const [libros] = await db.query(sql);
    res.status(200).json(libros);
  } catch (e) {
    console.log(e);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

//---
//Buscar por ID
exports.obtenerLibrosPorId = async (req, res) => {
  //1. Obteniendo el id desde la URL
  //params => http://miweb.com/api/modulo/7
  const { id } = req.params;

  //2. Preparar consulta
  const sql =
    "SELECT id, titulo, autor, numpaginas, categoria FROM libros WHERE id = ?";

  //3. Transacción
  try {
    //4. Deserialización
    const [libros] = await db.query(sql, [id]);

    //5. Validación
    //No encontramos el producto con el ID enviado
    if (libros.length == 0) {
      //Cuando se ejecuta "return" se FINALIZA el método
      return res.status(404).json({ mensaje: "No encontramos el producto" });
    }

    //6. Envíamos los resultados
    res.status(200).json(libros);
    //res.status(200).json(0);
  } catch (e) {
    console.log(e);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

//Actualizar
exports.actualizarLibro = async (req, res) => {
  //Necesitamos un parámetro
  const { id } = req.params;
  //Leer un JSON body
  const { titulo, autor, numpaginas, categoria } = req.body;

  //Validación => Es obligatorio que al menos uno tenga datos
  if (!titulo && !autor && !numpaginas && !categoria) {
    return res.status(400).json({ mensaje: "Falta completar los campos" });
  }

  let sqlParts = []; //Campos que sufrirán actualización
  let values = []; //Valores para los campos

  if (titulo) {
    sqlParts.push("titulo = ?");
    values.push(titulo);
  }

  if (autor) {
    sqlParts.push("autor = ?");
    values.push(autor);
  }

  if (numpaginas) {
    sqlParts.push("numpaginas = ?");
    values.push(numpaginas);
  }

  if (categoria) {
    sqlParts.push("categoria = ?");
    values.push(categoria);
  }

  if (sqlParts.length == 0) {
    return res.status(400).json({ mensaje: "No hay datos por actualizar" });
  }

  //Construir de manera dinánima la consulta
  const sql = `UPDATE libros SET ${sqlParts.join(", ")} WHERE id = ?`;
  values.push(id);

  try {
    const [result] = await db.query(sql, values);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ mensaje: "No encontramos el producto con el id" });
    }

    res.status(200).json({ mensaje: "Actualizado correctamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: "Error interno en el servidor" });
  }
};

//Eliminar
exports.eliminarLibro = async (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM libros WHERE id = ?"; //¡CUIDADO! DELETE ES IRREVERSIBLE

  try {
    const [ result ] = await db.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ mensaje: "Id no encontrado para eliminar" });
    }
    res.status(200).json({ mensaje: "Eliminado correctamente" });
  } catch (e) {
    console.error(e);
    req.status(500).json({ mensaje: "Error interno en el servidor" });
  }
};
