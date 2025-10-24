import { supabaseAdmin } from '../db/supabaseAdminClient.mjs';

//Registro de usuario en Supabase auth
export async function crearUsuario(email, password){
    const {data, error} = await supabaseAdmin.auth.signUp({
        email,
        password,
    });
    return {data, error};
}

//Login
export async function loginUsuario(email, password){
    const {data, error} = await supabaseAdmin.auth.signInWithPassword({
        email,
        password,
    });
    return {data, error};
}

//Obtener usuario autenticado a partir de un token JWT (supabase)
export async function obtenerUsuarioPorToken(token){
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    return { data, error };
}


/*
export async function buscarUsuario(usuario){
    const resultado = await pool.query(
        'SELECT * FROM usuarios WHERE username = $1', [usuario]
    )
    return resultado.rows[0];
}

export async function crearUsuario(usuario,passwordHash){
    const resultado = await pool.query(
        'INSERT INTO usuarios (username, password_hash) VALUES ($1, $2)',
        [usuario, passwordHash]
    );
    return resultado.rowCount > 0;
} 
*/