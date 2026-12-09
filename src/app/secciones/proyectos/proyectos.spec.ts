import { TestBed } from '@angular/core/testing';
import { Proyectos } from './proyectos';
import { PERFIL } from '../../data/perfil';

function crear() {
  const fixture = TestBed.createComponent(Proyectos);
  fixture.componentRef.setInput('proyectos', PERFIL.proyectos);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

describe('Proyectos', () => {
  it('pinta los tres proyectos', () => {
    const el = crear();
    expect(el.querySelector('section')?.id).toBe('proyectos');
    expect(el.querySelectorAll('article')).toHaveLength(3);
  });

  it('destaca Zaragoza a Paso con captura y enlaces externos seguros', () => {
    const destacado = crear().querySelector('article.proyecto--destacado')!;
    const img = destacado.querySelector('img')!;
    expect(img.getAttribute('alt')).toBeTruthy();
    expect(img.getAttribute('loading')).toBe('lazy');
    const enlaces = [...destacado.querySelectorAll('a')];
    expect(enlaces).toHaveLength(2);
    for (const a of enlaces) {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });

  it('los proyectos de empresa no tienen enlaces y lo explican', () => {
    const otros = [...crear().querySelectorAll('article:not(.proyecto--destacado)')];
    expect(otros).toHaveLength(2);
    for (const art of otros) {
      expect(art.querySelectorAll('a')).toHaveLength(0);
      expect(art.textContent).toContain('Proyecto de empresa, código privado');
    }
  });
});
