import React, { useState } from "react";
import {
getAuth,
signInWithEmailAndPassword,
createUserWithEmailAndPassword
} from "firebase/auth";
import "../firebase";
import "../styles/login.css";


const Login = ({onLoginSuccess}) => {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [isRegistering, setIsRegistering] = useState(false);
const [errorMessage, setErrorMessage] = useState("");

const auth = getAuth();

const handleSubmit = async (e) => {
  
e.preventDefault();
setErrorMessage("");


try {

  let userCredential;

  if (isRegistering) {
    userCredential = await createUserWithEmailAndPassword(auth, email, password);
  } else {
    userCredential = await signInWithEmailAndPassword(auth, email, password);
  }

  const user = userCredential.user;

  const token = await user.getIdToken();

  localStorage.setItem("token", token);
  localStorage.setItem("userEmail", user.email);

  if (onLoginSuccess) {
    if (onLoginSuccess) {
  onLoginSuccess(user.email);
}
  }

} catch (error) {

  if (error.code === "auth/user-not-found") {
    setErrorMessage("Account does not exist");
  } 
  else if (error.code === "auth/wrong-password") {
    setErrorMessage("Incorrect email or password");
  } 
  else if (error.code === "auth/email-already-in-use") {
    setErrorMessage("Email already registered");
  } 
  else {
    setErrorMessage("Incorrect email or password");
  }

  console.error(error);
}


};

return ( <div className="login-container">


  <div className="login-content">

    <div className="phone-icon">📞</div>

    <h1 className="app-title">Call Tracker Application</h1>

    <p className="welcome-text">
      {isRegistering ? "Create account" : "Login to continue"}
    </p>

    <form className="login-form" onSubmit={handleSubmit}>

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {errorMessage && (
        <p className="error-text">{errorMessage}</p>
      )}

      <button type="submit" className="login-button">
        {isRegistering ? "Register" : "Login"}
      </button>

    </form>

    <p className="switch-text">
      {isRegistering ? "Already have an account?" : "New user?"}
    </p>

    <button
      className="switch-btn"
      onClick={() => {
        setIsRegistering(!isRegistering);
        setErrorMessage("");
      }}
    >
      {isRegistering ? "Login Here" : "Register Here"}
    </button>

  </div>

</div>

);
};

export default Login;
