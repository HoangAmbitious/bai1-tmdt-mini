import { Navigate } from "react-router-dom";

const PrivateRouter = ({ children }) => {
  const isLogin = localStorage.getItem("user");
  return isLogin ? children : <Navigate to="/login" />;
};

export default PrivateRouter;
