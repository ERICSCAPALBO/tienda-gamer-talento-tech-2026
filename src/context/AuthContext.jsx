import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    let activo = true;

    const cancelarSuscripcion = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        if (!activo) return;

        setLoading(true);
        setUser(firebaseUser);
        setIsAdmin(false);
        setAuthError(null);

        if (!firebaseUser) {
          setLoading(false);
          return;
        }

        function sigueVigente() {
          return activo
            && auth.currentUser?.uid === firebaseUser.uid;
        }

        try {
          const referencia = doc(db, "admins", firebaseUser.uid);
          const resultado = await getDoc(referencia);

          if (sigueVigente()) {
            setIsAdmin(
              resultado.exists()
              && resultado.data().role === "admin"
            );
          }
        } catch (error) {
          console.error("Error al consultar el rol:", error);

          if (sigueVigente()) {
            setAuthError(
              "No se pudieron verificar los permisos de tu cuenta."
            );
          }
        } finally {
          if (sigueVigente()) {
            setLoading(false);
          }
        }
      },
      (error) => {
        console.error("Error de autenticación:", error);

        if (activo) {
          setUser(null);
          setIsAdmin(false);
          setAuthError("No se pudo comprobar la sesión.");
          setLoading(false);
        }
      }
    );

    return () => {
      activo = false;
      cancelarSuscripcion();
    };
  }, []);

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    return signOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        authError,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}