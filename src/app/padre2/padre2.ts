import { Component } from '@angular/core';

@Component({
  selector: 'app-padre2',
  standalone: false,
  templateUrl: './padre2.html',
  styleUrl: './padre2.css',
})
export class Padre2 {
  mensajeRecibido: string = '';

  recibirMensaje(mensaje: string) {
    this.mensajeRecibido = mensaje;
  }
}
