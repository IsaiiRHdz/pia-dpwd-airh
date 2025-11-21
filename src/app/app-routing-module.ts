import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Clase } from './clase/clase';
import { Propiedades } from './propiedades/propiedades';
import { Plantilla } from './plantilla/plantilla';
import { Ngifelse } from './ngifelse/ngifelse';
import { Ngfor } from './ngfor/ngfor';
import { FormulariosReactivos } from './formularios-reactivos/formularios-reactivos';
import { Padre } from './padre/padre';
import { Hijo } from './hijo/hijo';
import { Padre2 } from './padre2/padre2';
import { Hijo2 } from './hijo2/hijo2';
import { Validaciones } from './validaciones/validaciones';
import { Plantilla2 } from './plantilla2/plantilla2';
import { Padre3 } from './padre3/padre3';
import { Hijo3 } from './hijo3/hijo3';
import { Inicio } from './inicio/inicio';

const routes: Routes = [
  { path: 'inicio', component: Inicio },

  { path: 'clase', component: Clase },
  { path: 'propiedades', component: Propiedades },
  { path: 'plantilla', component: Plantilla },
  { path: 'ngifelse', component: Ngifelse },
  { path: 'ngfor', component: Ngfor },
  { path: 'formularios-reactivos', component: FormulariosReactivos },
  { path: 'padre', component: Padre },
  { path: 'hijo', component: Hijo },
  { path: 'padre2', component: Padre2 },
  { path: 'hijo2', component: Hijo2 },
  { path: 'validaciones', component: Validaciones },
  { path: 'plantilla2', component: Plantilla2 },
  { path: 'padre3', component: Padre3 },
  { path: 'hijo3', component: Hijo3 },

// Ruta por defecto: redirige a 'inicio'
{ path: '', redirectTo: 'inicio', pathMatch: 'full' },

// Ruta comodín para páginas no definidas
{ path: '**', redirectTo: 'inicio' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


