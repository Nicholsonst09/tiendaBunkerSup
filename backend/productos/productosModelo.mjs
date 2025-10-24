import { supabaseAdmin } from "../db/supabaseAdminClient.mjs";

export async function obtenerTodosLosProductos() {
    const {data, error } = await supabaseAdmin
        .from('productos')
        .select('*')
        .order('id', {ascending : true});
    if(error) throw error;
    return data;
}

export async function obtenerProductoPorId(id){
    const {data, error } = await supabaseAdmin
        .from('productos')
        .select('*')
        .eq('id', id)
        .maybeSingle();
    if(error) throw error;
    return data;
}

export async function crearProducto(producto){
    const {data, error } = await supabaseAdmin
        .from('productos')
        .insert([producto])
        .select()
        .single();
    if(error) throw error;
    return data;
}

export async function actualizarProducto(id, producto) {
    const {data, error} = await supabaseAdmin
    .from('productos')
    .update(producto)
    .eq('id', id)
    .select()
    .single();
    if(error) throw error;
    return data;    
}

export async function eliminarProducto(id) {
    const {data, error} = await supabaseAdmin
    .from('productos')
    .delete()
    .eq('id', id)
    .select()
    .single();
    if(error) throw error;
    return data; 
}