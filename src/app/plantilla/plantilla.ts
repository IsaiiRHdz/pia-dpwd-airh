import { Component } from '@angular/core';

@Component({
  selector: 'app-plantilla',
  standalone: false,
  templateUrl: './plantilla.html',
  styleUrl: './plantilla.css',
})
export class Plantilla {
  datos:string=""
  MostrarDatos(nombre:string, apellido:string, correo:string, telefono:string){
     this.datos = "Nombre: " + nombre + "\nApellido: " + apellido +
  "\nCorreo: " + correo + "\nTeléfono: "+ telefono
  }
}
