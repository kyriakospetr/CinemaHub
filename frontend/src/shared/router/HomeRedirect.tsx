import { Navigate } from "react-router-dom";
import { useAuth } from "../../features/users/context/AuthContext";

export function HomeRedirect() {
      const { user, loading } = useAuth();                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                      
      if (loading) return null;
      if (user?.role === 'ADMIN') return <Navigate to="/movies" replace />;                                                                                                                                                                                                                           
      if (user?.role === 'CASHIER') return <Navigate to="/today" replace />;                                                                                                                                                                                                                       
      return <Navigate to="/home" replace />;
  }   