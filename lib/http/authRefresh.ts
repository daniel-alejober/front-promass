import HttpClient from "./HttpClient";
import { TokenProvider } from "./providers/TokenProvider";

export async function refreshTokenRequest() {
  const refreshToken = await TokenProvider.getRefreshToken();

  if (!refreshToken) {
    throw new Error("No refresh token");
  }

  const response = await HttpClient.post<{
    access_token: string;
    refresh_token: string;
  }>("/auth/refresh", {
    refresh_token: refreshToken,
  });

  TokenProvider.setAccessToken(response.access_token);
  TokenProvider.setRefreshToken(response.refresh_token);
  return response.access_token;
}
