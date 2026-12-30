import { calcularJornada, segundosEnMazatlan } from './jornada';

const hora = (h: number, m = 0, s = 0) => h * 3600 + m * 60 + s;

describe('segundosEnMazatlan', () => {
  it.each([
    ['2026-01-15T15:00:00Z', hora(8)],
    ['2026-07-15T15:00:00Z', hora(8)],
    ['2026-01-16T00:00:00Z', hora(17)],
    ['2026-01-15T07:00:00Z', 0],
  ])('convierte %s a la hora de Mazatlán (UTC-7)', (iso, esperado) => {
    expect(segundosEnMazatlan(new Date(iso))).toBe(esperado);
  });
});

describe('calcularJornada', () => {
  it.each([
    [hora(7, 59, 59), 'antes', '09:00:00'],
    [hora(8), 'normal', '09:00:00'],
    [hora(8, 0, 1), 'normal', '08:59:59'],
    [hora(15, 59, 59), 'normal', '01:00:01'],
    [hora(16), 'cerca', '01:00:00'],
    [hora(16, 50), 'final', '00:10:00'],
    [hora(16, 59), 'ultimo-minuto', '00:01:00'],
    [hora(16, 59, 59), 'ultimo-minuto', '00:00:01'],
    [hora(17), 'salida', '00:00:00'],
    [hora(23, 59, 59), 'salida', '00:00:00'],
  ])('a los %i segundos del día la fase es %s y faltan %s', (segundos, fase, tiempo) => {
    expect(calcularJornada(segundos)).toMatchObject({ fase, tiempo });
  });

  it('avanza de 0 a 1 durante la jornada', () => {
    expect([hora(8), hora(12, 30), hora(17)].map((s) => calcularJornada(s).avance)).toEqual([
      0, 0.5, 1,
    ]);
  });
});
