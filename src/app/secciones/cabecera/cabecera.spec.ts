import { TestBed } from '@angular/core/testing';
import { Cabecera } from './cabecera';
import { PERFIL } from '../../data/perfil';

function crear() {
  const fixture = TestBed.createComponent(Cabecera);
  fixture.componentRef.setInput('perfil', PERFIL);
  fixture.detectChanges();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('Cabecera', () => {
  it('enlaza a cada sección y a contacto', () => {
    const { el } = crear();
    const hrefs = [...el.querySelectorAll('nav a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['#inicio', '#stack', '#proyectos', '#experiencia', '#contacto']);
    const contrata = [...el.querySelectorAll('a')].find((a) => a.textContent?.trim() === 'Contrátame');
    expect(contrata?.getAttribute('href')).toBe('#contacto');
  });

  it('abre el menú móvil con el botón y lo cierra al elegir un enlace', async () => {
    const { fixture, el } = crear();
    const boton = el.querySelector('button.cabecera__menu') as HTMLButtonElement;
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    expect(el.querySelector('#' + boton.getAttribute('aria-controls'))).not.toBeNull();

    boton.click();
    await fixture.whenStable();
    expect(boton.getAttribute('aria-expanded')).toBe('true');

    (el.querySelector('nav a[href="#proyectos"]') as HTMLAnchorElement).click();
    await fixture.whenStable();
    expect(boton.getAttribute('aria-expanded')).toBe('false');
  });
});
