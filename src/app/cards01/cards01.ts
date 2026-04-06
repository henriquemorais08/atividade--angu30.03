import { Component } from '@angular/core';

@Component({
  selector: 'app-cards01',
  imports: [],
  templateUrl: './cards01.html',
  styleUrl: './cards01.css',
})
export class Cards01 {

Tituloprincipal = 'Why choose Tourz';

diferenciais = [
  {
    icone: '/icons/ticket.svg fill.png',
    titulo: 'Ultimate flexibility',
    descricao:"You're in control, with free cancellation..."
  },
  {
    icone: '/icons/hot-air-balloon.svg.png',
    titulo: 'Memorable experiences',
    descricao: 'Browse and book tours and activities...'
  },
]

}
