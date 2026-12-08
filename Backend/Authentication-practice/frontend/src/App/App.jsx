import { AuthProvider } from "../Modules/auth/context/AuthContext"
import {RouterProvider} from 'react-router'
import routes from '../App/app.routes.jsx'
function App() {
  return(
    <AuthProvider>
<RouterProvider router={routes}/>
    </AuthProvider>
  )
}

export default App
