import { CategoriaModel, JuegoModel } from "../models/associations.js";

// Listar categorías activas con sus juegos relacionados
export const getCategorias = async (req, res) => {
  try {
    const categorias = await CategoriaModel.findAll({
      where: { estado: true },
      include: [
        {
          model: JuegoModel,
          as: "juegos",
          where: { estado: true },
          required: false,
        },
      ],
    });

    return res.status(200).json({ categorias });
  } catch (error) {
    return res.status(500).json({
      message: "Error al listar las categorías",
      error: error.message,
    });
  }
};

// Obtener una categoría por ID con sus juegos
export const getCategoriaById = async (req, res) => {
  try {
    const { id } = req.params;

    const categoria = await CategoriaModel.findOne({
      where: { id, estado: true },
      include: [
        {
          model: JuegoModel,
          as: "juegos",
          where: { estado: true },
          required: false,
        },
      ],
    });

    if (!categoria) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    return res.status(200).json({ categoria });
  } catch (error) {
    return res.status(500).json({
      message: "Error al consultar la categoría",
      error: error.message,
    });
  }
};

// Crear una nueva categoría
export const createCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ message: "El campo nombre es requerido" });
    }

    const existe = await CategoriaModel.findOne({ where: { nombre: nombre.trim() } });
    if (existe) {
      return res.status(400).json({ message: "Ya existe una categoría con ese nombre" });
    }

    const nuevaCategoria = await CategoriaModel.create({
      nombre: nombre.trim(),
      descripcion: descripcion || null,
    });

    return res.status(201).json({
      message: "Categoría creada exitosamente",
      categoria: nuevaCategoria,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al crear la categoría",
      error: error.message,
    });
  }
};

// Actualizar una categoría
export const updateCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, estado } = req.body;

    const categoria = await CategoriaModel.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    if (nombre !== undefined && nombre.trim() === "") {
      return res.status(400).json({ message: "El nombre no puede estar vacío" });
    }

    await categoria.update({
      nombre: nombre ? nombre.trim() : categoria.nombre,
      descripcion: descripcion !== undefined ? descripcion : categoria.descripcion,
      estado: estado !== undefined ? estado : categoria.estado,
    });

    return res.status(200).json({
      message: "Categoría actualizada exitosamente",
      categoria,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar la categoría",
      error: error.message,
    });
  }
};

// Eliminar categoría (eliminación lógica)
export const deleteCategoria = async (req, res) => {
  try {
    const { id } = req.params;

    const categoria = await CategoriaModel.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ message: "Categoría no encontrada" });
    }

    await categoria.update({ estado: false });

    return res.status(200).json({
      message: "Categoría eliminada lógicamente",
      categoria,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar la categoría",
      error: error.message,
    });
  }
};