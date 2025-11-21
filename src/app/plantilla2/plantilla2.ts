import { Component } from '@angular/core';

@Component({
  selector: 'app-plantilla2',
  standalone: false,
  templateUrl: './plantilla2.html',
  styleUrl: './plantilla2.css',
})
export class Plantilla2 {
  usuario: any = {};
  mostrar: boolean = false

  submitForm(form: any) {
    // Aquí puedes enviar los datos del usuario
    // a tu servidor o realizar otras acciones
    console.log('Formulario válido, datos del usuario:', this.usuario);
    this.mostrar = !this.mostrar
  }
}
