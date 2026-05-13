import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  standalone: false,
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.scss',
})
export class Calculadora {
  displayActual: string = '0';
  operandoA: number = 0;
  operandoB: number = 0;
  operacion: string = '';
  esperandoSegundoNumero: boolean = false;
  mensajeError: string = '';

  presionarNumero(num: string): void {
    if (this.esperandoSegundoNumero) {
      this.displayActual = num;
      this.esperandoSegundoNumero = false;
    } else {
      this.displayActual = this.displayActual === '0' ? num : this.displayActual + num;
    }
  }

  presionarOperacion(op: string): void {
    this.operandoA = Number(this.displayActual);
    this.operacion = op;
    this.esperandoSegundoNumero = true;
    this.mensajeError = '';
  }

  calcular(): void {
    this.operandoB = Number(this.displayActual);
    let resultado: number = 0;

    switch (this.operacion) {
      case '+':
        resultado = this.operandoA + this.operandoB;
        break;
      case '-': 
        resultado = this.operandoA - this.operandoB;
        break;
      case '*':
        resultado = this.operandoA * this.operandoB;
        break;
      case '/':
        if (this.operandoB === 0) {
          this.mensajeError = "Error: No puedes dividir por cero, down";
          this.displayActual = '0';
          return;
        }
        resultado = this.operandoA / this.operandoB;
        break;
    }
    this.displayActual = resultado.toString();
    this.operacion = '';
  }

  limpiar(): void {
    this.displayActual = '0';
    this.operandoA = 0;
    this.operandoB = 0;
    this.operacion = '';
    this.mensajeError = '';
  }
}
