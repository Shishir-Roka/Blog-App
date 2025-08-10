import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function AuthLayout({ children, authentication = true }) {
  const navigate = useNavigate();
  const { status, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!loading) {
      if (authentication && !status) {
        navigate('/login');
      } else if (!authentication && status) {
        navigate('/');
      }
    }
  }, [status, loading, navigate, authentication]);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return <>{children}</>;
}
