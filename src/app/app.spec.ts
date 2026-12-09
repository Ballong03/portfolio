import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('compone la cabecera fuera de main y las secciones dentro', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector(':scope > app-cabecera')).not.toBeNull();
    expect(el.querySelector('main app-cifras')).not.toBeNull();
    expect(el.querySelector('main app-contacto')).not.toBeNull();
  });
});
