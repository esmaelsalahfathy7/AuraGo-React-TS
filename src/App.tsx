import AuthenticationProvider from "./Contexts/AuthenticationProvider";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthenticationProvider>
      <AppRoutes />
    </AuthenticationProvider>
  );
}

export default App;
