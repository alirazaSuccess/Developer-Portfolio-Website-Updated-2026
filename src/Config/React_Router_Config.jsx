import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";

import { Home } from "../Pages/Home.jsx";
import { useEffect, useState } from "react";
import Splash_logo from "../Components/Splash_logo.jsx";


const React_Router_Config = ({ theme, toggleTheme }) => {
  const [loading, setLoading] = useState(true);

  // ✅ 2 second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route
          path="/"
          element={<Home theme={theme} toggleTheme={toggleTheme} />}
        />
      </Route>
    )
  );

  // ✅ Show animation first
  if (loading) {
    return <Splash_logo />;
  }

  return <RouterProvider router={router} />;
};

export { React_Router_Config };