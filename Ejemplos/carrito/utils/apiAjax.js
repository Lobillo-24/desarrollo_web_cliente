/**
 *
 * @param {string} url get de captura de datos
 * @returns
 */

/*
export function getAPI(url) {
  return fetch(url).then((result) => result.json());
}

export function getAPICallback(url, callback, callbackError) {
  fetch(url)
    .then((result) => result.json())
    .then((datos) => callback(datos))
    .catch((error) => callbackError(error));
}
*/
/* 2 versión con async - await */
export async function getAPI(url) {
  const result = await fetch(url);
  const datos = await result.json();
  return datos;
}

export async function getAPICallback(url, callback, callbackError) {
  try {
    const result = await fetch(url);
    const datos = await result.json();
    callback(datos);
  } catch (error) {
    callbackError(error);
  }
}

/* 3 Versión mejorada 

export async function getAPI(url) {
    const result = await fetch(url);

    if (!result.ok) {
        throw new Error("Error HTTP: " + result.status);
    }

    return result.json();
}

export async function getAPICallback(url, callback, callbackError) {
    try {
        const datos = await getAPI(url);
        callback(datos);
    } catch (error) {
        callbackError(error);
    }
}

*/