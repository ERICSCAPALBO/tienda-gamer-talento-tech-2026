import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import { uploadImage } from "../../../services/uploadImage";

const INITIAL_PRODUCT = {
  name: "",
  brand: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  image: "",
};

export function ProductFormContainer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [product, setProduct] = useState(INITIAL_PRODUCT);
  const [file, setFile] = useState(null);
  const [imageMode, setImageMode] = useState("url");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [loadingProduct, setLoadingProduct] = useState(isEditing);
  const [loadError, setLoadError] = useState(null);

  useEffect(() => {
    let activo = true;

    setProduct(INITIAL_PRODUCT);
    setFile(null);
    setImageMode("url");
    setErrors({});
    setLoadError(null);

    if (!id) {
      setLoadingProduct(false);
      return;
    }

    setLoadingProduct(true);

    getProductById(id)
      .then((datos) => {
        if (!activo) return;

        if (!datos) {
          setLoadError("El producto no existe.");
          return;
        }

        setProduct({
          name: datos.name || "",
          brand: datos.brand || "",
          price: String(datos.price ?? ""),
          stock: String(datos.stock ?? ""),
          category: datos.category || "",
          description: datos.description || "",
          image: datos.image || "",
        });
      })
      .catch((error) => {
        console.error("Error al cargar el producto:", error);

        if (activo) {
          setLoadError("No se pudo cargar el producto.");
        }
      })
      .finally(() => {
        if (activo) {
          setLoadingProduct(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;

    setProduct((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function handleFileChange(e) {
    setFile(e.target.files?.[0] || null);
  }

  function handleImageModeChange(mode) {
    setImageMode(mode);
    setFile(null);
    setErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    const newErrors = validateProduct(product, file, imageMode);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const imageUrl = imageMode === "file"
        ? await uploadImage(file)
        : product.image.trim();

      const productData = {
        name: product.name.trim(),
        brand: product.brand.trim(),
        price: Number(product.price),
        stock: Number(product.stock),
        category: product.category,
        description: product.description.trim(),
        image: imageUrl,
      };

      if (isEditing) {
        await updateProduct(id, productData);

        navigate("/admin", {
          replace: true,
          state: {
            message: "Producto actualizado correctamente.",
          },
        });
      } else {
        const newId = await createProduct(productData);

        navigate(`/admin/products/success/${newId}`, {
          replace: true,
        });
      }
    } catch (error) {
      console.error("Error al guardar el producto:", error);

      setErrors({
        general: error.code === "permission-denied"
          ? "Tu cuenta no tiene permiso para guardar productos."
          : error.message || "No se pudo guardar el producto.",
      });
    } finally {
      setLoading(false);
    }
  }

  if (loadingProduct) {
    return <p role="status">Cargando datos del producto...</p>;
  }

  if (loadError) {
    return (
      <section>
        <p role="alert">{loadError}</p>
        <Link to="/admin">Volver al panel</Link>
      </section>
    );
  }

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      isEditing={isEditing}
      imageMode={imageMode}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onImageModeChange={handleImageModeChange}
      onSubmit={handleSubmit}
    />
  );
}