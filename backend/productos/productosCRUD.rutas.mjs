import express from 'express';
import multer from 'multer';
import * as controlador from "./productosControlador.mjs";

const router = express.Router();
const upload = multer();

router.get("/", controlador.obtenerTodosLosProductos);
router.get("/:id", controlador.obtenerProductoPorId);

router.post("/", upload.single('imagenFile'), controlador.crearProducto);
router.put("/:id", upload.single('imagenFile'), controlador.actualizarProducto);
router.delete("/:id", controlador.eliminarProducto);

export default router;