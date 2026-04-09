import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu/menu';
import { Banner } from './banner/banner';
import { Cards01 } from './cards01/cards01';
import { Cards02 } from './cards02/cards02';
import { Cards03 } from './cards03/cards03';
import { Cards04 } from './cards04/cards04';
import { Cards05 } from './cards05/cards05';
import { Cards06 } from './cards06/cards06';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu,Banner,Cards01,Cards02,Cards03,Cards04,Cards05,Cards06],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('atividade-angular');
}
          