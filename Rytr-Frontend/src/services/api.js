import axios from 'axios';
import conf from '../conf/config';


const api = axios.create({
  baseURL: conf.baseApiUrl
});

api.interceptors.request.use((config) => {
  const token = JSON?.parse(localStorage?.getItem('accessToken'));
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (!(config.data instanceof FormData)) {
    config.headers['Content-Type'] = 'application/json';
  }

  return config;
});

// Flag to avoid multiple refresh calls
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retrying
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;
      const refreshToken = JSON?.parse(localStorage?.getItem('refreshToken'));

      try {
        const res = await axios.post(`${conf.baseApiUrl}/users/refresh-token`, { refreshToken });
        const newAccessToken = res?.data?.data?.accessToken;
        const newRefreshToken = res?.data?.data?.refreshToken;

        localStorage.setItem('accessToken', JSON?.stringify(newAccessToken));
        localStorage.setItem('refreshToken', JSON?.stringify(newRefreshToken));
        api.defaults.headers.common['Authorization'] = `Bearer ${newAccessToken}`;
        processQueue(null, newAccessToken);

        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login'; // or use navigation logic
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
