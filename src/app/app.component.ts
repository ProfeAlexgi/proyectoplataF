import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  pestanaActiva: string = 'registros';

  cambiarPestana(pestana: string) {
    this.pestanaActiva = pestana;
  }
}