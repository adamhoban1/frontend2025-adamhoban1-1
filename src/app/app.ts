import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Auctions } from "./auctions/auctions";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, Auctions],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('adamhobanauctionfront');
}
