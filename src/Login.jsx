import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

export default function Login() {
  const login = async () => {
    await signInWithEmailAndPassword(
      auth,
      "test@bilene.com",
      "123456"
    );
    alert("Giriş başarılı");
  };

  return <button onClick={login}>Login</button>;
}
