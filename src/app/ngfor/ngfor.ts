import { Component } from '@angular/core';
import { Maestro } from '../maestro';

@Component({
  selector: 'app-ngfor',
  standalone: false,
  templateUrl: './ngfor.html',
  styleUrl: './ngfor.css',
})
export class Ngfor {
  ListaMaestros:Maestro[]=[
    {nombre:"Juan Zarate", edad:30, materia:"POO",activo:true, img_url:"https://picsum.photos/id/447/900"},
    {nombre:"Mauricio Perez", edad:29, materia:"Redes",activo:true, img_url:"https://picsum.photos/id/338/900"},
    {nombre:"Jorge Gonzalez", edad:35, materia:"Angular",activo:true, img_url:"https://picsum.photos/id/1/900"},
    {nombre:"Susana Anbriz", edad:42, materia:"Visual",activo:true, img_url:"https://picsum.photos/id/64/900"},
    {nombre:"Diego Lopez", edad:25, materia:"C#",activo:true, img_url:"https://picsum.photos/id/177/900"},
]
}
