import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

function App() {
  const handleSuccess = (credentialResponse: any) => {
    const token = credentialResponse.credential;
    const user = jwtDecode(token);

    console.log("Token:", token);
    console.log("Usuario:", user);
  };

  const handleError = () => {
    console.log("Error en el login");
  };

  return (
    <div>
      <h1>Login con Google</h1>
      <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
    </div>
  );
}

export default App;
