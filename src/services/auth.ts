export function setAccessToken(token: string | null) {
  if(token) {
    localStorage.setItem('accessToken', token)
  } else {
    localStorage.removeItem('accessToken')
  }
}

export function getAccessToken() {
  return localStorage.getItem('accessToken')
}