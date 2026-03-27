import { Component, computed, inject } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { Router, RouterOutlet } from "@angular/router";
import { AuthCustomService } from '../auth-custom.service';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { BasketService } from '../basket-state';


@Component({
  selector: 'app-sidenav',
  imports: [MatSidenavModule, MatToolbarModule, MatButtonModule, MatIconModule, MatListModule, MatBadgeModule, RouterOutlet, AsyncPipe],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.scss',
})
export class Sidenav {
  constructor(public router: Router) {}
  private authService = inject(AuthCustomService);
  private basketService = inject(BasketService);
  isAuthenticated$ = this.authService.isAuthenticated$
  isAdmin$ = this.authService.currentUser$.pipe(map(user => user?.role === 'admin'));
  basketItemCount = computed(() => this.basketService.basket().length);

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
  }


}
