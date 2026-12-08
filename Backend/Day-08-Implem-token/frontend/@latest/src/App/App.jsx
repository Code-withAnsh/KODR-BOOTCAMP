import './App.css'
import { useState } from 'react'
import routes from "./app.routes.jsx"
import { AuthProvider } from "../Modules/auth/context/AuthContext.jsx";
import { RouterProvider } from 'react-router'

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}
export default App