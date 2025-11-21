import { Component } from '@angular/core';
import { ServicioAIRH } from '../servicio-airh';

@Component({
  selector: 'app-padre3',
  standalone: false,
  templateUrl: './padre3.html',
  styleUrl: './padre3.css',
})
export class Padre3 {
  constructor(private ServicioAIRHService: ServicioAIRH) { }

  addName(name: string) {
    this.ServicioAIRHService.addName(name);
  }
}
