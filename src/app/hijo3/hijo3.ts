import { Component } from '@angular/core';
import { ServicioAIRH } from '../servicio-airh';

@Component({
  selector: 'app-hijo3',
  standalone: false,
  templateUrl: './hijo3.html',
  styleUrl: './hijo3.css',
})
export class Hijo3 {
  names: string[] = [];

  constructor(private ServicioAIRHService: ServicioAIRH) { }

  ngOnInit() {
    this.names = this.ServicioAIRHService.getNames();
  }
}
