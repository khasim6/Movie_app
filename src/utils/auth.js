export const getJwtToken = () => {
  const match = document.cookie.match(/(?:^|;\s*)jwt_token=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : ''
}

export const setJwtToken = (token) => {
  document.cookie = `jwt_token=${encodeURIComponent(token)}; path=/; max-age=604800`
}

export const clearAuth = () => {
  document.cookie = 'jwt_token=; path=/; max-age=0'
  localStorage.removeItem('username')
  localStorage.removeItem('password')
}

export const isAuthenticated = () => Boolean(getJwtToken())

export const saveCredentials = (username, password) => {
  localStorage.setItem('username', username)
  localStorage.setItem('password', password)
}

export const getStoredUsername = () => localStorage.getItem('username') || ''
export const getStoredPassword = () => localStorage.getItem('password') || ''

export const getMaskedPassword = (password = '') => {
  if (!password) return ''
  return '•'.repeat(password.length)
}
