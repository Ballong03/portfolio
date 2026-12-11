import { TestBed } from '@angular/core/testing';
import { Contacto } from './contacto';
import { PERFIL, Perfil } from '../../data/perfil';

function crear(perfil: Perfil = PERFIL) {
  const fixture = TestBed.createComponent(Contacto);
  fixture.componentRef.setInput('perfil', perfil);
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}
const enlaces = (el: HTMLElement) => [...el.querySelectorAll('a')];

describe('Contacto', () => {
  it('invita a trabajar juntos y enlaza el email', () => {
    const el = crear();
    expect(el.querySelector('h2')?.textContent?.trim()).toBe('¿Trabajamos juntos?');
    expect(enlaces(el).some((a) => a.getAttribute('href') === 'mailto:diegoballonga@gmail.com')).toBe(true);
  });

  it('abre GitHub en una pestaña nueva de forma segura', () => {
    const github = enlaces(crear()).find((a) => a.textContent?.trim() === 'GitHub')!;
    expect(github.getAttribute('href')).toBe('https://github.com/Ballong03');
    expect(github.getAttribute('target')).toBe('_blank');
    expect(github.getAttribute('rel')).toContain('noopener');
  });

  it('no muestra LinkedIn mientras no haya enlace', () => {
    expect(enlaces(crear({ ...PERFIL, linkedin: null })).some((a) => a.textContent?.includes('LinkedIn'))).toBe(false);
  });

  it('muestra LinkedIn cuando hay enlace', () => {
    const el = crear({ ...PERFIL, linkedin: 'https://linkedin.com/in/x' });
    const li = enlaces(el).find((a) => a.textContent?.trim() === 'LinkedIn');
    expect(li?.getAttribute('href')).toBe('https://linkedin.com/in/x');
  });

  it('firma el pie', () => {
    expect(crear().querySelector('footer')?.textContent).toContain(
      '© 2026 Diego Ballonga Padilla. Hecho con Angular.',
    );
  });
});
