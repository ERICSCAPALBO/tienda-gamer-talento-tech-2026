export async function uploadImage(file) {
  const apiKey = import.meta.env.VITE_IMGBB_API_KEY;

  if (!apiKey) {
    throw new Error("Falta configurar la clave de ImgBB.");
  }

  if (!file) {
    throw new Error("Seleccioná una imagen.");
  }

  const datosFormulario = new FormData();

  datosFormulario.append("image", file);

  const respuesta = await fetch(
    `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      body: datosFormulario,
    }
  );

  const datos = await respuesta.json();

  if (!respuesta.ok || !datos.success || !datos.data?.url) {
    throw new Error("No se pudo subir la imagen. Intentá nuevamente.");
  }

  return datos.data.url;
}