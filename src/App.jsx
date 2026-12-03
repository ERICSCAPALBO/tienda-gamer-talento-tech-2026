import { Route, Routes } from "react-router-dom";

import { Nav } from "./components/Nav/Nav";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { Login } from "./components/Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { Footer } from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Nav />

      <main className="contenido">
        <Routes>
          <Route
            path="/"
            element={<ItemListContainer />}
          />

          <Route
            path="/product/:id"
            element={<ItemDetailContainer />}
          />

          <Route
            path="/cart"
            element={<CartView />}
          />

          <Route
            path="/admin/login"
            element={<Login />}
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={<h1>Página no encontrada</h1>}
          />

          <Route
            path="/admin/products/new"
            element={
              <ProtectedRoute>
                <ProductFormContainer />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/success/:id"
            element={
              <ProtectedRoute>
                <ProductSuccess />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/:id/edit"
            element={
              <ProtectedRoute>
                <ProductFormContainer />
              </ProtectedRoute>
            }
          />
        </Routes>
       
      </main>
       <Footer />
    </>
  );
}

export default App;