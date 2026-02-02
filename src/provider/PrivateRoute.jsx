import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
  const location = useLocation();
  console.log(location);

  if (loading) {
    return <div>Loading...</div>; // or a spinner
  }

  if (user) {
    return children;
  } else {
    return <Navigate state={location?.pathname} to={'/register'}></Navigate>;

    // return (
    //   <Navigate to="/register" state={{ from: location.pathname }} replace />
    // );
  }
};

export default PrivateRoute;
