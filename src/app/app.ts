import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { Cards01 } from './cards01/cards01';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu,Cards01],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('atividade-angular');
}
          