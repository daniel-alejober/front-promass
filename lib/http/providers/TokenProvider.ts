import { cookies } from "next/headers";

const ACCESS = "access_token";
const REFRESH = "refresh_token";

export class TokenProvider {
  static async getAccessToken() {
    const store = await cookies();
    return store.get(ACCESS)?.value ?? null;
  }

  static async getRefreshToken() {
    const store = await cookies();
    return store.get(REFRESH)?.value ?? null;
  }

  static async setAccessToken(token: string) {
    const store = await cookies();

    store.set(ACCESS, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }

  static async setRefreshToken(token: string) {
    const store = await cookies();

    store.set(REFRESH, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  }

  static async clear() {
    const store = await cookies();

    store.delete(ACCESS);
    store.delete(REFRESH);
  }
}
