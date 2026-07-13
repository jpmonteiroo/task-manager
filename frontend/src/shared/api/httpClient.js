import axios from "axios";

export function createHttpClient({ sessionStorage, baseURL }) {
  const httpClient = axios.create({ baseURL });

  httpClient.interceptors.request.use((config) => {
    const token = sessionStorage.getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  return httpClient;
}
