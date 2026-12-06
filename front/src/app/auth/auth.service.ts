import { HttpClient, HttpParams } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { map, Observable, tap } from "rxjs";

const TOKEN_KEY = "altenshop.token";

interface JwtPayload {
  sub?: string;
  scope?: string;
  exp?: number;
}

function decode(token: string | null): JwtPayload | null {
  if (!token) return null;
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

function readStoredToken(): string | null {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const payload = decode(token);
    if (payload?.exp && payload.exp * 1000 > Date.now()) return token;
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // storage unavailable
  }
  return null;
}

@Injectable({ providedIn: "root" })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _token = signal<string | null>(readStoredToken());

  public readonly token = this._token.asReadonly();
  public readonly isLoggedIn = computed(() => this._token() !== null);
  private readonly payload = computed(() => decode(this._token()));
  public readonly email = computed(() => this.payload()?.sub ?? null);
  public readonly isAdmin = computed(() =>
    (this.payload()?.scope ?? "").split(" ").includes("ADMIN"),
  );

  /** The backend reads email/password as form params, not JSON. */
  login(email: string, password: string): Observable<void> {
    const body = new HttpParams().set("email", email).set("password", password);
    return this.http.post<{ access_token: string }>("/auth/login", body).pipe(
      tap(({ access_token }) => this.setToken(access_token)),
      map(() => undefined),
    );
  }

  register(user: { username: string; email: string; password: string }): Observable<unknown> {
    return this.http.post("/addUserAccount", user);
  }

  logout(redirect = true) {
    this.setToken(null);
    if (redirect) this.router.navigate(["/login"]);
  }

  private setToken(token: string | null) {
    this._token.set(token);
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      // storage unavailable: token stays in memory only
    }
  }
}
