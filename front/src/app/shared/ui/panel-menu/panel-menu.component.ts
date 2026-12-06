import { Component, computed, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from "../../../auth/auth.service";

interface NavItem {
  label: string;
  icon: string;
  routerLink: string[];
  adminOnly?: boolean;
}

@Component({
  selector: "app-panel-menu",
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="nav">
      <span class="nav-title">Menu</span>
      @for (item of visibleItems(); track item.label) {
        <a class="nav-link" [routerLink]="item.routerLink" routerLinkActive="active">
          <i [class]="item.icon"></i>
          <span>{{ item.label }}</span>
        </a>
      }
    </nav>
  `,
  styles: [`
    .nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nav-title {
      padding: 0 12px 8px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--disabled-text);
    }
    .nav-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 11px 14px;
      border-radius: var(--radius-sm);
      color: var(--primary-font-color);
      font-weight: 500;
      text-decoration: none;
      transition: background 0.15s, color 0.15s;
    }
    .nav-link:hover {
      background: var(--secondary-bg-color);
      color: var(--heading-color);
    }
    .nav-link.active {
      background: var(--primary-color-soft);
      color: var(--primary-color);
      font-weight: 600;
    }
    .nav-link i {
      font-size: 1.05rem;
    }
    @media (max-width: 768px) {
      .nav { flex-direction: row; overflow-x: auto; }
      .nav-title { display: none; }
    }
  `],
})
export class PanelMenuComponent {
  private readonly auth = inject(AuthService);

  private readonly items: NavItem[] = [
    { label: "Accueil", icon: "pi pi-home", routerLink: ["/home"] },
    { label: "Produits", icon: "pi pi-barcode", routerLink: ["/products/list"], adminOnly: true },
    { label: "Contact", icon: "pi pi-envelope", routerLink: ["/contact"] },
  ];

  public readonly visibleItems = computed(() =>
    this.items.filter((item) => !item.adminOnly || this.auth.isAdmin()),
  );
}
