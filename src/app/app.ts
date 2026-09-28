import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiscRoulette } from './disc-roulette/disc-roulette';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DiscRoulette],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SpinPutt');
}
