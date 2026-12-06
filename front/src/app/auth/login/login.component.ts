import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { switchMap } from "rxjs";
import { AuthService } from "../auth.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.css",
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  public readonly mode = signal<"login" | "register">("login");
  public readonly loading = signal(false);
  public readonly error = signal<string | null>(null);
  public readonly expired = this.route.snapshot.queryParamMap.has("expired");

  public readonly form = this.fb.nonNullable.group({
    username: [""],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(4)]],
  });

  toggleMode() {
    this.mode.update((m) => (m === "login" ? "register" : "login"));
    this.error.set(null);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, email, password } = this.form.getRawValue();
    this.loading.set(true);
    this.error.set(null);

    const login$ = this.mode() === "register"
      ? this.auth.register({ username: username || email, email, password })
          .pipe(switchMap(() => this.auth.login(email, password)))
      : this.auth.login(email, password);

    login$.subscribe({
      next: () => {
        this.loading.set(false);
        const returnUrl = this.route.snapshot.queryParamMap.get("returnUrl") ?? "/home";
        this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(
          this.mode() === "register"
            ? "Impossible de créer le compte (email déjà utilisé ?)"
            : "Email ou mot de passe incorrect",
        );
      },
    });
  }
}
