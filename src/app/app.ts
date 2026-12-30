import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { calcularJornada, Fase, segundosEnMazatlan } from './jornada';

const MENSAJES: Record<Fase, string> = {
  antes: 'La jornada empieza a las 8:00 a. m.',
  normal: 'para salir',
  cerca: '¡Ya falta menos de una hora!',
  final: '¡Ve guardando tus cosas!',
  'ultimo-minuto': '¡Último minuto!',
  salida: '¡Hora de salir!',
};

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  host: {
    '[attr.data-fase]': 'jornada().fase',
    '[style.--avance]': 'jornada().avance',
  },
})
export class App {
  private readonly segundos = signal(segundosEnMazatlan(new Date()));

  protected readonly jornada = computed(() => calcularJornada(this.segundos()));
  protected readonly mensaje = computed(() => MENSAJES[this.jornada().fase]);
  protected readonly confeti = Array.from({ length: 48 }, (_, i) => i);

  constructor() {
    // Se lee el reloj real en cada tic, así la cuenta no se desfasa si el navegador pausa la pestaña.
    const intervalo = setInterval(() => this.segundos.set(segundosEnMazatlan(new Date())), 250);
    inject(DestroyRef).onDestroy(() => clearInterval(intervalo));
  }
}
