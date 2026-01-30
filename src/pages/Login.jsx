import LoginCard from "../components/LoginCard";
import "../styles/login.css";

const Login = ({ onLogin }) => {
  return (
    <div className="login-container">
      <LoginCard onLogin={onLogin} />
    </div>
  );
};

export default Login;



// import LoginCard from "../components/LoginCard";
// import "../styles/login.css";

// const Login = () => {
//   return (
//     <div className="login-container">
//       <LoginCard />
//     </div>
//   );
// };

// export default Login;
