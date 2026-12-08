import { JuegoModel, CategoriaModel } from "../models/associations.js";

// Listar juegos activos con su categoría relacionada
export const getJuegos = async (req, res) => {
  try {
    const juegos = await JuegoModel.findAll({
      where: { estado: true },
      include: [
        {
          model: CategoriaModel,
          as: "categoria",
          attributes: ["id", "nombre", "descripcion"],
        },
      ],
    });

    return res.status(200).json({ juegos });
  } catch (error) {
    return res.status(500).json({
      message: "Error al listar los juegos",
      error: error.message,
    });
  }
};

// Obtener un juego por ID con su categoría
export const getJuegoById = async (req, res) => {
  try {
    const { id } = req.params;

    const juego = await JuegoModel.findOne({
      where: { id, estado: true },
      include: [
        {
          model: CategoriaModel,
          as: "categoria",
          attributes: ["id", "nombre", "descripcion"],
        },
      ],
    });

    if (!juego) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }

    return res.status(200).json({ juego });
  } catch (error) {
    return res.status(500).json({
      message: "Error al consultar el juego",
      error: error.message,
    });
  }
};

// Crear un nuevo juego
export const createJuego = async (req, res) => {
  try {
    const { titulo, plataforma, precio, stock, categoria_id } = req.body;

    if (!titulo || !plataforma || precio === undefined || !categoria_id) {
      return res.status(400).json({
        message: "Los campos titulo, plataforma, precio y categoria_id son requeridos",
      });
    }

    if (Number(precio) < 0 || (stock !== undefined && Number(stock) < 0)) {
      return res.status(400).json({
        message: "El precio y el stock no pueden ser negativos",
      });
    }

    const categoria = await CategoriaModel.findOne({
      where: { id: categoria_id, estado: true },
    });

    if (!categoria) {
      return res.status(404).json({
        message: "La categoría indicada no existe o está inactiva",
      });
    }

    const nuevoJuego = await JuegoModel.create({
      titulo: titulo.trim(),
      plataforma: plataforma.trim(),
      precio,
      stock: stock ?? 0,
      categoria_id,
    });

    const juegoConCategoria = await JuegoModel.findByPk(nuevoJuego.id, {
      include: [{ model: CategoriaModel, as: "categoria", attributes: ["id", "nombre"] }],
    });

    return res.status(201).json({
      message: "Juego creado exitosamente",
      juego: juegoConCategoria,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al crear el juego",
      error: error.message,
    });
  }
};

// Actualizar un juego
export const updateJuego = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, plataforma, precio, stock, estado, categoria_id } = req.body;

    const juego = await JuegoModel.findByPk(id);
    if (!juego) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }

    if (precio !== undefined && Number(precio) < 0) {
      return res.status(400).json({ message: "El precio no puede ser negativo" });
    }

    if (stock !== undefined && Number(stock) < 0) {
      return res.status(400).json({ message: "El stock no puede ser negativo" });
    }

    if (categoria_id !== undefined) {
      const categoria = await CategoriaModel.findOne({
        where: { id: categoria_id, estado: true },
      });
      if (!categoria) {
        return res.status(404).json({
          message: "La categoría indicada no existe o está inactiva",
        });
      }
    }

    await juego.update({
      titulo: titulo ? titulo.trim() : juego.titulo,
      plataforma: plataforma ? plataforma.trim() : juego.plataforma,
      precio: precio !== undefined ? precio : juego.precio,
      stock: stock !== undefined ? stock : juego.stock,
      estado: estado !== undefined ? estado : juego.estado,
      categoria_id: categoria_id !== undefined ? categoria_id : juego.categoria_id,
    });

    const juegoActualizado = await JuegoModel.findByPk(juego.id, {
      include: [{ model: CategoriaModel, as: "categoria", attributes: ["id", "nombre"] }],
    });

    return res.status(200).json({
      message: "Juego actualizado exitosamente",
      juego: juegoActualizado,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al actualizar el juego",
      error: error.message,
    });
  }
};

// Eliminar juego (eliminación lógica)
export const deleteJuego = async (req, res) => {
  try {
    const { id } = req.params;

    const juego = await JuegoModel.findByPk(id);
    if (!juego) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }

    await juego.update({ estado: false });

    return res.status(200).json({
      message: "Juego eliminado lógicamente",
      juego,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar el juego",
      error: error.message,
    });
  }
};