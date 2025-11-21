import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Clase } from './clase/clase';
import { Propiedades } from './propiedades/propiedades';
import { Plantilla } from './plantilla/plantilla';
import { Ngifelse } from './ngifelse/ngifelse';
import { Ngfor } from './ngfor/ngfor';
import { FormulariosReactivos } from './formularios-reactivos/formularios-reactivos';
import { Hijo } from './hijo/hijo';
import { Hijo2 } from './hijo2/hijo2';
import { Padre } from './padre/padre';
import { Padre2 } from './padre2/padre2';
import { Validaciones } from './validaciones/validaciones';
import { Plantilla2 } from './plantilla2/plantilla2';
import { Padre3 } from './padre3/padre3';
import { Hijo3 } from './hijo3/hijo3';
import { Inicio } from './inicio/inicio';

@NgModule({
  declarations: [
    App,
    Clase,
    Propiedades,
    Plantilla,
    Ngifelse,
    Ngfor,
    FormulariosReactivos,
    Hijo,
    Hijo2,
    Padre,
    Padre2,
    Validaciones,
    Plantilla2,
    Padre3,
    Hijo3,
    Inicio
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule, 
    FormsModule          
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }

