const INICIO = 8 * 3600;
const FIN = 17 * 3600;
const DURACION = FIN - INICIO;

export type Fase = 'antes' | 'normal' | 'cerca' | 'final' | 'ultimo-minuto' | 'salida';

export interface Jornada {
  fase: Fase;
  /** Cuenta regresiva en formato HH:MM:SS. */
  tiempo: string;
  /** Avance de la jornada, de 0 (8:00) a 1 (17:00). */
  avance: number;
}

const formatoMazatlan = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Mazatlan',
  hourCycle: 'h23',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
});

/** Segundos transcurridos desde la medianoche en Mazatlán, sin importar la zona del equipo. */
export function segundosEnMazatlan(fecha: Date): number {
  const partes = formatoMazatlan.formatToParts(fecha);
  const valor = (tipo: string) => Number(partes.find((parte) => parte.type === tipo)?.value);
  return valor('hour') * 3600 + valor('minute') * 60 + valor('second');
}

export function calcularJornada(segundosDelDia: number): Jornada {
  const restante = Math.min(DURACION, Math.max(0, FIN - segundosDelDia));
  return {
    fase: segundosDelDia < INICIO ? 'antes' : calcularFase(restante),
    tiempo: [restante / 3600, (restante / 60) % 60, restante % 60]
      .map((n) => String(Math.floor(n)).padStart(2, '0'))
      .join(':'),
    avance: 1 - restante / DURACION,
  };
}

function calcularFase(restante: number): Fase {
  if (restante === 0) return 'salida';
  if (restante <= 60) return 'ultimo-minuto';
  if (restante <= 10 * 60) return 'final';
  if (restante <= 3600) return 'cerca';
  return 'normal';
}
