import express from "express";
import cors from "cors";
import { PORT } from "./config/config.js";
import { sequelize } from "./db/conexion.js";
import "./models/associations.js";
import { categoriaRoutes } from "./router/CategoriaRouter.js";
import { juegoRoutes } from "./router/JuegoRouter.js";

const _PORT = PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", categoriaRoutes);
app.use("/api", juegoRoutes);

const main = async () => {
  try {
    await sequelize.authenticate();
    console.log("Base de datos conectada.");
    await sequelize.sync({ alter: false });
    app.listen(_PORT, () => {
      console.log(`Servidor corriendo en el puerto => ${_PORT}`);
    });
  } catch (error) {
    console.log(`Error ${error}`);
  }
};

main();

