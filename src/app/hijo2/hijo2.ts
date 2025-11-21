import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hijo2',
  standalone: false,
  templateUrl: './hijo2.html',
  styleUrl: './hijo2.css',
})
export class Hijo2 {
  @Output() mensajeEnviado = new EventEmitter<string>();

  enviarMensaje(mensaje: string) {
    this.mensajeEnviado.emit(mensaje);
  }
}
