import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

interface AuthUser {
  access_token: string;
  profile: {
    email: string;
    name: string;
    preferred_username: string;
    email_verified: boolean;
  };
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signoutRedirect: () => Promise<void>;
  signinRedirect: () => void;
  error: Error | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  signoutRedirect: async () => {},
  signinRedirect: () => { window.location.href = "/login"; },
  error: null,
});

export const FirebaseAuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const accessToken = await firebaseUser.getIdToken();
          setUser({
            access_token: accessToken,
            profile: {
              email: firebaseUser.email || "",
              name: firebaseUser.displayName || firebaseUser.email || "",
              preferred_username: firebaseUser.displayName || firebaseUser.email || "",
              email_verified: firebaseUser.emailVerified,
            },
          });
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        signoutRedirect: () => signOut(auth),
        signinRedirect: () => { window.location.href = "/login"; },
        error: null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useFirebaseAuth = () => useContext(AuthContext);
export const useAuth = useFirebaseAuth;

