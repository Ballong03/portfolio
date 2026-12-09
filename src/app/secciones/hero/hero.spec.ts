import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';
import { PERFIL } from '../../data/perfil';

function crear() {
  const fixture = TestBed.createComponent(Hero);
  fixture.componentRef.setInput('perfil', PERFIL);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}
const enlace = (el: HTMLElement, texto: string) =>
  [...el.querySelectorAll('a')].find((a) => a.textContent?.trim() === texto)!;

describe('Hero', () => {
  it('tiene un único h1 con el saludo', () => {
    const h1s = crear().querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toContain('Hola, soy Diego.');
    expect(h1s[0].textContent).toContain('Construyo aplicaciones web');
  });

  it('oculta el cursor decorativo a los lectores de pantalla', () => {
    expect(crear().querySelector('.hero__cursor')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('muestra las 8 tecnologías con su nombre', () => {
    const insignias = [...crear().querySelectorAll('.hero__tecnologia')];
    expect(insignias).toHaveLength(8);
    expect(insignias.map((i) => i.getAttribute('title'))).toEqual(PERFIL.tecnologias.map((t) => t.nombre));
  });

  it('enlaza a los proyectos y descarga el CV', () => {
    const el = crear();
    expect(enlace(el, 'Ver mis proyectos').getAttribute('href')).toBe('#proyectos');
    const cv = enlace(el, 'Descargar CV');
    expect(cv.getAttribute('href')).toBe(PERFIL.cv);
    expect(cv.hasAttribute('download')).toBe(true);
  });

  it('incluye el avatar', () => {
    expect(crear().querySelector('app-avatar')).not.toBeNull();
  });
});
