export function validateProduct(product, file, imageMode) {
  const errors = {};

  if (!product.name.trim()) {
    errors.name = "Ingresá el nombre del producto.";
  }

  if (!product.brand.trim()) {
    errors.brand = "Ingresá la marca.";
  }

  const price = Number(product.price);

  if (
    String(product.price).trim() === ""
    || !Number.isFinite(price)
    || price <= 0
  ) {
    errors.price = "Ingresá un precio mayor que cero.";
  }

  const stock = Number(product.stock);

  if (
    String(product.stock).trim() === ""
    || !Number.isInteger(stock)
    || stock < 0
  ) {
    errors.stock = "Ingresá un stock entero igual o mayor que cero.";
  }

  if (!product.category) {
    errors.category = "Seleccioná una categoría.";
  }

  if (!product.description.trim()) {
    errors.description = "Ingresá una descripción.";
  }

  if (imageMode === "url") {
    try {
      const url = new URL(product.image.trim());

      if (
        url.protocol !== "https:"
        || ["ibb.co", "www.ibb.co"].includes(url.hostname)
      ) {
        errors.image = "Usá el enlace directo HTTPS de la imagen.";
      }
    } catch {
      errors.image = "Ingresá una dirección válida para la imagen.";
    }
  } else {
    if (!file) {
      errors.image = "Seleccioná una imagen.";
    } else if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ) {
      errors.image = "Seleccioná una imagen JPG, PNG o WebP.";
    } else if (file.size > 32 * 1024 * 1024) {
      errors.image = "La imagen debe pesar como máximo 32 MB.";
    }
  }

  return errors;
}