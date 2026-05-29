/* handle unauthorized global */

import { http } from '../http'

http.interceptors.response.use(
  (response) => response,
  
  (error) => {
    if (error.response.status === 401) {
      localStorage.removeItem('access_token')
      window.location.href = '/login'
    }

    return Promise.reject(error)
  },
)
