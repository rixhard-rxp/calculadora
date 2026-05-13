import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Calculadora } from './componentes/calculadora/calculadora';
import { Pantalla } from './componentes/pantalla/pantalla';
import { Boton } from './componentes/boton/boton';

@NgModule({
  declarations: [App, Calculadora, Pantalla, Boton],
  imports: [BrowserModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
