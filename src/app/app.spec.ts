import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('cuenta hasta las 5:00 p. m. de Mazatlán y celebra la salida', () => {
    vi.setSystemTime('2026-01-15T23:59:58Z');
    const fixture = TestBed.createComponent(App);
    const elemento = fixture.nativeElement as HTMLElement;
    const tiempo = () => elemento.querySelector('[role=timer]')?.getAttribute('aria-label');

    fixture.detectChanges();
    expect(tiempo()).toBe('00:00:02');
    expect(elemento.querySelector('.confeti')).toBeNull();

    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(tiempo()).toBe('00:00:01');

    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(tiempo()).toBe('00:00:00');
    expect(elemento.textContent).toContain('¡Hora de salir!');
    expect(elemento.querySelector('.confeti')).not.toBeNull();
  });
});
