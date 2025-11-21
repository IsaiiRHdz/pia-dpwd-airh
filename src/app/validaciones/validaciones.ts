import { Component } from '@angular/core';

@Component({
  selector: 'app-validaciones',
  standalone: false,
  templateUrl: './validaciones.html',
  styleUrl: './validaciones.css',
})
export class Validaciones {
  usuario: any = {};
  mostrar: boolean = false

  submitForm2(formulario: any) {
    if (formulario.valid) {
      // Aquí puedes enviar los datos del usuario a tu servidor o realizar otras acciones
      console.log('Formulario válido, datos del usuario:', this.usuario);
      this.mostrar = !this.mostrar
    } else {
      console.error('Formulario inválido. Por favor, complete todos los campos correctamente.');
    }
  }
}
