const ACCESS_TOKEN_KEY = 'access_token';
// const REFRESH_TOKEN_KEY = 'refresh_token';

// method to save the access token in the local browser storage, this will allow us to persist the access token across page reloads and browser sessions
// so the user will not have to log in again every time they refresh the page or close and reopen the browser
export function saveAccessToken(token: string): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

// method to get the access token from the local browser storage
export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

// method to remove the access token from the local browser storage
// this is mainly used when the user logs out or when user session expires
export function removeAccessToken(): void {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}

// method to save the refresh token in the local browser storage, this will allow us to persist the refresh token across page reloads and browser sessions
// export function saveRefreshToken(token: string): void {
//   localStorage.setItem(REFRESH_TOKEN_KEY, token);
// }

// // method to get the refresh token from the local browser storage
// // when a request returns 401 Unauthorized, you will use this function to try refreshing the session.
// export function getRefreshToken(): string | null {
//   return localStorage.getItem(REFRESH_TOKEN_KEY);
// }

// // method to remove the refresh token from the local browser storage
// // this is mainly used when the user logs out.
// export function removeRefreshToken(): void {
//   localStorage.removeItem(REFRESH_TOKEN_KEY);
// }

export function saveAuthTokens(accessToken: string, refreshToken: string): void {
  saveAccessToken(accessToken);
//   saveRefreshToken(refreshToken);
}

export function clearAuthTokens(): void {
  removeAccessToken();
//   removeRefreshToken();
}
