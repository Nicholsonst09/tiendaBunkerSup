import { obtenerUsuarioPorToken } from "./auth.modelo.mjs";

export async function verificarToken (req, res, next){
    const {token} = req.cookies;
    if (!token) return res.redirect('/admin/index.html');

    try{
        const { data, error } = await obtenerUsuarioPorToken(token);
        if (error || !data?.user) {
            console.error('Token inválido o expirado:', error?.message);
            return res.redirect('/admin/index.html');
        }

        req.usuario = data.user; //Se guarda info del usuario
        next();
    }catch (error){
        console.error('Error verificando token:', error.message);
        return res.redirect('/admin/index.html');
    }
}
