import { Component } from '@angular/core';

@Component({
  selector: 'app-clase',
  standalone: false,
  templateUrl: './clase.html',
  styleUrl: './clase.css',
})
export class Clase {
  clase_actual:string = 'Ninguna'
  deshabilitado:boolean = false
  grande:boolean = false
  cursiva:boolean = false
  subrayado:boolean = false
}
