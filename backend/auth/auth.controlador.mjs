import { crearUsuario, loginUsuario} from './auth.modelo.mjs';

export async function registrar(req, res){
    const {email, pass} = req.body;
    if (!email || !pass) return res.status(400).json({ error: "Faltan datos" });

    try{
        const {data, error} = await crearUsuario(email, pass,);
        if (error){
            console.error('Error al registrar usuario:', error.message);
            return res.status(400).json({ error: error.message });
        }

        console.log(`✅ Usuario registrado correctamente: ${email}`);
        return res.redirect('/admin/index.html');

        //return res.status(201).json({ message: 'Usuario registrado correctamente', data });
    }catch(error){
        console.error('Error interno al registrar', error.message);
        return res.sendStatus(500);
    }
}

export async function login(req, res){
    const {email, pass} = req.body;
    if (!email || !pass) return res.status(400).json({ error: 'Faltan datos' });

    try{
        const { data, error } = await loginUsuario(email, pass);
        if (error) {
        console.error('Error al iniciar sesión:', error.message);
        return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        //Guardamos el token de sesión
        res.cookie('token', data.session.access_token, {
            httpOnly: true,
            secure: true, 
            sameSite: 'Strict',
            maxAge: 24 * 60 * 60 * 1000
        })

        console.log(`✅ Login exitoso para: ${email}`);
        return res.redirect('/CRUD/admin.html');
    }catch (error) {
        console.error('Error interno al iniciar sesión:', error.message);
        return res.sendStatus(500);
    }
}

export function logout(req, res){
    res.clearCookie('token');
    console.log('🔒 Sesión cerrada');
    return res.redirect('/admin/index.html');
}