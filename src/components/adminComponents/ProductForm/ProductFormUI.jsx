import { Link } from "react-router-dom";
import { PRODUCT_IMAGES } from "../../../data/productImages";

const FIELDS = [
  { name: "name", label: "Nombre", type: "text" },
  { name: "brand", label: "Marca", type: "text" },
  {
    name: "price",
    label: "Precio en pesos",
    type: "number",
    min: "0.01",
    step: "0.01",
  },
  {
    name: "stock",
    label: "Stock",
    type: "number",
    min: "0",
    step: "1",
  },
];

const CATEGORIES = [
  "Memorias RAM",
  "Almacenamiento",
  "Procesadores",
  "Periféricos",
  "Placas de video",
];

function FieldError({ message, id }) {
  return message ? (
    <p id={id} className="mensaje-error" role="alert">
      {message}
    </p>
  ) : null;
}

export function ProductFormUI({
  product,
  errors,
  loading,
  isEditing = false,
  imageMode,
  onChange,
  onFileChange,
  onImageModeChange,
  onSubmit,
}) {
  return (
    <section>
      <header className="formulario-encabezado">
        <p className="admin-etiqueta">
          ADMINISTRACIÓN / CATÁLOGO
        </p>

        <h1>
          {isEditing ? "Editar producto" : "Agregar producto"}
        </h1>

        <p>
          {isEditing
            ? "Actualizá los datos que se muestran en tu tienda."
            : "Completá los datos para sumar un producto a tu tienda."}
        </p>
      </header>

      <form
        className="formulario-producto"
        onSubmit={onSubmit}
        noValidate
      >
        <fieldset
          className="campos-producto"
          disabled={loading}
        >
          {FIELDS.map((field) => (
            <div key={field.name} className="campo-producto">
              <label htmlFor={`product-${field.name}`}>
                {field.label}
              </label>

              <input
                id={`product-${field.name}`}
                name={field.name}
                type={field.type}
                min={field.min}
                step={field.step}
                value={product[field.name]}
                onChange={onChange}
                required
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={
                  errors[field.name]
                    ? `error-${field.name}`
                    : undefined
                }
              />

              <FieldError
                id={`error-${field.name}`}
                message={errors[field.name]}
              />
            </div>
          ))}

          <div className="campo-producto campo-completo">
            <label htmlFor="product-category">
              Categoría
            </label>

            <select
              id="product-category"
              name="category"
              value={product.category}
              onChange={onChange}
              required
              aria-invalid={Boolean(errors.category)}
              aria-describedby={
                errors.category ? "error-category" : undefined
              }
            >
              <option value="">Seleccioná una categoría</option>

              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <FieldError
              id="error-category"
              message={errors.category}
            />
          </div>

          <div className="campo-producto campo-completo">
            <label htmlFor="product-description">
              Descripción
            </label>

            <textarea
              id="product-description"
              name="description"
              rows={4}
              value={product.description}
              onChange={onChange}
              required
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description
                  ? "error-description"
                  : undefined
              }
            />

            <FieldError
              id="error-description"
              message={errors.description}
            />
          </div>

          <fieldset className="opciones-imagen">
            <legend>Imagen del producto</legend>

            <label>
              <input
                type="radio"
                name="imageMode"
                checked={imageMode === "url"}
                onChange={() => onImageModeChange("url")}
              />
              Usar un enlace
            </label>

            <label>
              <input
                type="radio"
                name="imageMode"
                checked={imageMode === "file"}
                onChange={() => onImageModeChange("file")}
              />
              Subir un archivo
            </label>
          </fieldset>

          {imageMode === "url" ? (
            <div className="campo-producto campo-completo">
              <label htmlFor="product-image">
                Enlace directo de la imagen
              </label>

              <input
                id="product-image"
                name="image"
                type="url"
                list="product-images"
                placeholder="https://i.ibb.co/..."
                value={product.image}
                onChange={onChange}
                aria-invalid={Boolean(errors.image)}
                aria-describedby={
                  errors.image ? "error-image" : undefined
                }
              />

              <datalist id="product-images">
                {PRODUCT_IMAGES.map((image) => (
                  <option
                    key={image.url}
                    value={image.url}
                    label={image.label}
                  />
                ))}
              </datalist>

              <p>
                Podés elegir uno de los enlaces sugeridos
                o pegar el enlace de tu imagen.
              </p>
            </div>
          ) : (
            <div className="campo-producto campo-completo">
              <label htmlFor="product-file">
                Seleccionar archivo
              </label>

              <input
                id="product-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={onFileChange}
                aria-invalid={Boolean(errors.image)}
                aria-describedby={
                  errors.image ? "error-image" : undefined
                }
              />
            </div>
          )}

          <FieldError
            id="error-image"
            message={errors.image}
          />

          {imageMode === "url" && product.image && (
            <img
              className="imagen-preview"
              src={product.image}
              alt="Vista previa del producto"
            />
          )}

          <FieldError message={errors.general} />

          <button
            type="submit"
            className="boton"
            disabled={loading}
          >
            {loading
                ? "Guardando..."
                : isEditing
                    ? "Guardar cambios"
                    : "Guardar producto"}
          </button>
        </fieldset>

        <Link to="/admin" className="enlace-volver">
          Volver al panel
        </Link>
      </form>
    </section>
  );
}