import AuthenticationProvider from "./Contexts/AuthenticationProvider";
import ToastProvider from "./Contexts/ToastProvider";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ToastProvider>
      <AuthenticationProvider>
        <AppRoutes />
      </AuthenticationProvider>
    </ToastProvider>
  );
}

export default App;
