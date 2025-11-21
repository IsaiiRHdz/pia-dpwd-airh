import { Component } from '@angular/core';

@Component({
  selector: 'app-padre',
  standalone: false,
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre {
  NombreDelPadre: string = "";

  CambiarNombre(nombre: string) {
    this.NombreDelPadre = nombre;
  }
}
