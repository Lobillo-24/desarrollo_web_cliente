const URL_USUARIOS = "http://localhost:3000/usuarios";

// Pregunta anti-bot: una suma con números al azar. Devuelve el resultado correcto
export const nuevaPregunta = (idLabel) => {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  document.getElementById(idLabel).textContent = "Anti-bot: ¿cuánto es " + a + " + " + b + "?";
  return a + b;
};

// Simula un token: texto aleatorio + usuario + fecha codificado en base64
const generarToken = (usuario) => {
  const aleatorio = Math.random().toString(36).substring(2);
  return btoa(usuario + ":" + Date.now() + ":" + aleatorio);
};

// Busca el usuario en JSON Server y comprueba la contraseña
export const login = (usuario, password) => {
  return fetch(URL_USUARIOS + "?usuario=" + encodeURIComponent(usuario))
    .then((response) => {
      if (!response.ok) {
        throw new Error("Error " + response.status);
      }
      return response.json();
    })
    .then((usuarios) => {
      // JSON Server devuelve un array con los que coinciden
      if (usuarios.length === 0 || usuarios[0].password !== password) {
        throw new Error("Usuario o contraseña incorrectos");
      }
      const sesion = {
        usuario: usuarios[0].usuario,
        nombre: usuarios[0].nombre,
        token: generarToken(usuarios[0].usuario),
      };
      sessionStorage.setItem("sesion", JSON.stringify(sesion));
      return sesion;
    });
};

// Devuelve la sesión guardada o null si no hay token
export const getSesion = () => {
  const sesion = JSON.parse(sessionStorage.getItem("sesion"));
  if (sesion === null || !sesion.token) {
    return null;
  }
  return sesion;
};

// Cierra la sesión borrando el token
export const logout = () => {
  sessionStorage.removeItem("sesion");
};
