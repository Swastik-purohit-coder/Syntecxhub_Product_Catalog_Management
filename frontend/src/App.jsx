import { useState } from "react";
import ProductList from "./pages/ProductList";
import AuthPage from "./pages/AuthPage";
import { hasAuthToken, logoutUser } from "./services/api";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(hasAuthToken());

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div>
      <ProductList onLogout={handleLogout} />
    </div>
  );
}

export default App;