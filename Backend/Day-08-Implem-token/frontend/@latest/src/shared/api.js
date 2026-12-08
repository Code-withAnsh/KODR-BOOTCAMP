import axios from "axios";
import { useAuth } from "../Modules/auth/context/AuthContext";
const api = axios.create({
  baseURL: "http://localhost:5173/api", //by default 5173 per handle nhi hota hai isko
  //configure karenge vite.config se
  withCredentials: true, //jitni bhi api call karenge usme cookies ka data jayega\
});
const useApi = () => {
  const { accessToken } = useAuth();

  api.interceptors.request.use(
    //hum jitni bhi req axios ke help se send karenge
    // us her req ke headers me authorisation me acesstoken ayega jiss se server ko
    //her req ke saath accesstoken mile
    (config) => {
      if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
      return config;
    },
    (error) => {
      return Promise.reject(error);
    },
  );
  return api;
};
export default useApi;
