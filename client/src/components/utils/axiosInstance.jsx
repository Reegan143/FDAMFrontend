import axios from "axios";

const createAPIInstanceAuth = (port) => {
  console.log(`Creating Auth API instance on port: ${port}`);
  return axios.create({
    // baseURL: `http://${import.meta.env.VITE_HOST}:${port}/api`,
    baseURL: `https://fdam-authbackend-ehfgb8ewbecsffc5.southeastasia-01.azurewebsites.net/api`,
  });
};
const createAPIInstanceUser = (port) => {
  return axios.create({
    // baseURL: `http://${import.meta.env.VITE_HOST}:${port}/api`,
    baseURL:`https://fdam-userbackend-aygranc3hwexf4cv.southeastasia-01.azurewebsites.net/api`,
  });
};
const createAPIInstanceAdmin = (port) => {
  return axios.create({
    // baseURL: `http://${import.meta.env.VITE_HOST}:${port}/api`,
    baseURL: `https://fdam-adminbackend-gqhuhbh0eactgpar.southeastasia-01.azurewebsites.net/api`,
  });
};
const createAPIInstanceVendor = (port) => {
  return axios.create({
    // baseURL: `http://${import.meta.env.VITE_HOST}:${port}/api`,
    baseURL: `https://fdam-vendorbackend-dxd6dhb6ephzb5eh.southeastasia-01.azurewebsites.net/api`,
  });
};
const createAPIInstanceUtils = (port) => {
  return axios.create({
    // baseURL: `http://${import.meta.env.VITE_HOST}:${port}/api`,
    baseURL: `https://fdam-utilsbackend-cwfvc2erdjggdne7.southeastasia-01.azurewebsites.net/api`,
  });
};

export const userAPI = createAPIInstanceUser(import.meta.env.VITE_PORT);
export const adminAPI = createAPIInstanceAdmin(import.meta.env.VITE_ADMINPORT);
export const vendorAPI = createAPIInstanceVendor(import.meta.env.VITE_VENDORPORT);
export const utilsAPI = createAPIInstanceUtils(import.meta.env.VITE_UTILSPORT);
export const authAPI = createAPIInstanceAuth(import.meta.env.VITE_AUTHPORT);
// export const authAPI = "fdam-authbackend-ehfgb8ewbecsffc5.southeastasia-01.azurewebsites.net/api"

const instances = [userAPI, adminAPI, vendorAPI, utilsAPI];
export const setAuthToken = (getToken) => {
  
  instances.forEach(instance => {
    instance.interceptors.request.use(
      (config) => {
        const token = getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        if (!(error instanceof Error)) {
          return Promise.reject(new Error(error?.message.error || 'Request failed'));
        }
        return Promise.reject(error);
      }
    );
  });
};



export default {
  user: userAPI,
  admin: adminAPI,
  vendor: vendorAPI,
  utils: utilsAPI,
  auth : authAPI
};
