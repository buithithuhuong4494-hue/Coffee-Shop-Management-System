import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { filter } from 'rxjs/operators';

import { AuthService } from './core/services/auth.service';
import { ToastComponent } from './shared/toast/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ToastComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal(
    'Coffee-Shop-Management-System-Web'
  );

  laTrangDangNhap: boolean = false;
  menuMo: boolean = false;

  constructor(
    private router: Router,
    public authService: AuthService
  ) {
    this.capNhatTrangHienTai(this.router.url);

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event) => {
        const navigationEnd = event as NavigationEnd;

        this.capNhatTrangHienTai(
          navigationEnd.urlAfterRedirects
        );

        this.menuMo = false;
      });
  }

  private capNhatTrangHienTai(url: string): void {
    this.laTrangDangNhap =
      url === '/login' ||
      url.startsWith('/login?');
  }

  toggleMenu(): void {
    this.menuMo = !this.menuMo;
  }

  dangXuat(): void {
    this.authService.dangXuat();
    this.router.navigate(['/login']);
  }
}