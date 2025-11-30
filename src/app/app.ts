import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { Sidenav } from "./sidenav/sidenav";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, MatSidenavModule, MatToolbarModule, MatButtonModule, MatIconModule, MatListModule, Sidenav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('adamhobanauctionfront');
}
