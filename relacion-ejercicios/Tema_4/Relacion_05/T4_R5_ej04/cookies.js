// Ejercicio 4: funciones genéricas para manejar cookies

// Crea la cookie identificador=valor. fechaExpiracion es un objeto Date (si es null, cookie de sesión)
export const CrearCookie = (identificador, valor, fechaExpiracion) => {
  // encodeURIComponent para que admita cualquier carácter (ñ, espacios, ;...)
  let cookie = identificador + "=" + encodeURIComponent(valor) + ";path=/";
  if (fechaExpiracion !== null) {
    cookie += ";expires=" + fechaExpiracion.toUTCString();
  }
  document.cookie = cookie;
};

// Devuelve el valor de la cookie o null si no existe
export const LeerCookie = (identificador) => {
  const cookies = document.cookie.split(";");
  for (let i = 0; i < cookies.length; i++) {
    const partes = cookies[i].trim().split("=");
    if (partes[0] === identificador) {
      return decodeURIComponent(partes[1]);
    }
  }
  return null;
};

// Borra la cookie poniéndole una fecha de caducidad ya pasada
export const BorrarCookie = (identificador) => {
  document.cookie = identificador + "=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT";
};
