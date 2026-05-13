import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-boton',
  standalone: false,
  templateUrl: './boton.html',
  styleUrl: './boton.scss',
})
export class Boton {
  @Input() etiqueta: string = '';
  @Output() clickeado = new EventEmitter<string>();

  enviarValor() {
    this.clickeado.emit(this.etiqueta);
  }
}
