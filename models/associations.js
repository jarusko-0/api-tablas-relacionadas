import { CategoriaModel } from "./CategoriaModel.js";
import { JuegoModel } from "./JuegoModel.js";

// Relación 1:N — Una categoría tiene muchos juegos
CategoriaModel.hasMany(JuegoModel, {
  foreignKey: "categoria_id",
  as: "juegos",
  onDelete: "CASCADE",
});

// Relación inversa — Cada juego pertenece a una categoría
JuegoModel.belongsTo(CategoriaModel, {
  foreignKey: "categoria_id",
  as: "categoria",
});

export { CategoriaModel, JuegoModel };