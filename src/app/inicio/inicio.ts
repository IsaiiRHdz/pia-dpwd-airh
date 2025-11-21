import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  standalone: false,
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
currentIndex = 0;

  next() {
    this.currentIndex = (this.currentIndex + 1) % 3; 
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + 3) % 3;
  }

  constructor() {

  }
}
