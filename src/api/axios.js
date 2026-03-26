import axios from 'axios'

// NOTE: Replace HARDCODED_TOKEN with a real JWT
// POST http://localhost:8080/api/auth/login
// Body: { "username": "admin", "password": "admin" }
// We will fix this in Session 13 with Context.
const TOKEN = 'eyJhbGciOiJIUzUxMiJ9.eyJhdXRob3JpdGllcyI6W3siYXV0aG9yaXR5IjoiUk9MRV9VU0VSIn1dLCJ1c2VybmFtZSI6ImFkbWluIiwic3ViIjoiYWRtaW4iLCJpYXQiOjE3NzQ0ODk3NDcsImV4cCI6MTc3NDU3NjE0N30.ypJsf2xsl4EoENpa-t6jBoxfJw6uat1e2cw3QOzliiUxkSrmMDyHecKonT3mUoNIKn7LtOr3xlbSGk1y5UG0hA'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
})

export default api
