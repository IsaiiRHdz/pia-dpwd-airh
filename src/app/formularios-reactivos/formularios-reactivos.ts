import { Component } from '@angular/core';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-formularios-reactivos',
  standalone: false,
  templateUrl: './formularios-reactivos.html',
  styleUrl: './formularios-reactivos.css',
})
export class FormulariosReactivos {
  registroForm: FormGroup;
  MostrarDatos: boolean = false;

  constructor(private formBuilder: FormBuilder) {
    this.registroForm = this.formBuilder.group({
      nombre: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
      fecha: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]]
    });
  }

  onSubmit() {
    if (this.registroForm && this.registroForm.valid) {
      console.log('Formulario válido. Datos: ');
      console.log('Nombre:', this.registroForm.value.nombre);
      console.log('Correo Electrónico:', this.registroForm.value.email);
      console.log('Contraseña:', this.registroForm.value.password);
      this.MostrarDatos = true;
    } else {
      console.error('Formulario inválido. Por favor, completa todos los campos correctamente.');
    }
  }
}
