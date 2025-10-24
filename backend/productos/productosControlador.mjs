import * as modelo from "./productosModelo.mjs";
import { supabaseAdmin } from "../db/supabaseAdminClient.mjs";

const IMAGES_BUCKET = 'productos';

async function subirImagenABucket(buffer, filename, contentType){
    const path = `productos/${Date.now()}_${filename}`;
    const { error: uploadError } = await supabaseAdmin
        .storage
        .from(IMAGES_BUCKET)
        .upload(path, buffer, { contentType, upsert: false });

    if (uploadError) throw uploadError;

    //Obtener URl pública
    const { data } = supabaseAdmin.storage.from(IMAGES_BUCKET).getPublicUrl(path);
    return { publicUrl: data.publicUrl, path };
}

async function eliminarImagenDelBucket(imagenUrl) {
    if (!imagenUrl) return;
    try{
        //Extrar el path del bucket desde la URL pública
        const urlParts = imagenUrl.split('/');
        const index = urlParts.findIndex(p => p === IMAGES_BUCKET);
        if (index === -1) return;
        const path = urlParts.slice(index).join('/');
        await supabaseAdmin.storage.from(IMAGES_BUCKET).remove([path]);
    }catch (error) {
        console.error('No se pudo borrar la imagen del bucket:', error.message);
    }
}

export async function obtenerTodosLosProductos(req, res) {
    try{
        const productos = await modelo.obtenerTodosLosProductos();
        res.status(200).json(productos);
    }catch(error){
        console.error('Error al obtener productos:',error.message);
        res.status(500).json({error: 'Error al obtener los productos'});
    }
}

export async function obtenerProductoPorId(req, res){
    try{
        const id = req.params.id;
        const producto = await modelo.obtenerProductoPorId(id);
        if (!producto) {
            return res.status(404).json({error: "Producto no encontrado"});
        }
        res.status(200).json(producto);
    }catch(error){
        console.error('Error al obtener producto:',error.message);
        res.status(500).json({error: 'Error al obtener el producto'});
    }
}

// Esta función requiere el archivo
export async function crearProducto(req, res){
    try{
        const {nombre, categoria, precio} = req.body;

        if (!req.file){
            return res.status(400).json({ error: 'Se requiere imagen del producto' });
        }

        const { buffer, originalname, mimetype } = req.file;
        const { publicUrl } = await subirImagenABucket(buffer, originalname, mimetype);

        const nuevo = await modelo.crearProducto({
            nombre, 
            precio,
            categoria, 
            imagen: publicUrl
        })

        res.status(201).json(nuevo);
    }catch(error){
        console.error('Error al crear producto:', error.message);
        res.status(500).json({ error: 'Error al crear el producto' });
    }
}


//Actualizar producto: También puede incluir nueva imagen
export async function actualizarProducto(req, res){
    try{
        const id = req.params.id;
        const { nombre, categoria, precio } = req.body;

        const productoActual = await modelo.obtenerProductoPorId(id);
        if (!productoActual) return res.status(404).json({ error: 'Producto no encontrado' });

        let imagenUrl = productoActual.imagen;

        if (req.file) {
            //Acá se subiría la nueva imagen
            const { buffer, originalname, mimetype } = req.file;
            const { publicUrl } = await subirImagenABucket(buffer, originalname, mimetype);
            //Borramos la que estaba antes
            await eliminarImagenDelBucket(productoActual.imagen);
            imagenUrl = publicUrl;
        }

        const actualizado = await modelo.actualizarProducto({
            nombre,
            precio,
            categoria,
            imagen: imagenUrl
        })
        
        if (!actualizado) {
            return res.status(404).json({ error: "Producto no encontrado"});
        }

        res.status(200).json(actualizado);
    }catch(error){
        console.error('Error al actualizar producto:', error.message);
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
}

export async function eliminarProducto(req, res) {
    try {
        const id = req.params.id;
        const producto = await modelo.obtenerProductoPorId(id);
        if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

        //ELimnamos la imagend del bucket
        await eliminarImagenDelBucket(producto.imagen);

        const eliminado = await modelo.eliminarProducto(id);
        if (!eliminado) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.status(200).json({ mensaje: 'Producto eliminado', eliminado });
    } catch (error) {
        console.error('Error al eliminar producto:', error.message);
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
}
