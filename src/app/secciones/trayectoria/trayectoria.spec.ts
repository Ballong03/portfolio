import { TestBed } from '@angular/core/testing';
import { Trayectoria } from './trayectoria';
import { PERFIL } from '../../data/perfil';

describe('Trayectoria', () => {
  it('muestra experiencia y formación con el hito actual marcado', () => {
    const fixture = TestBed.createComponent(Trayectoria);
    fixture.componentRef.setInput('experiencia', PERFIL.experiencia);
    fixture.componentRef.setInput('formacion', PERFIL.formacion);
    fixture.componentRef.setInput('otraExperiencia', PERFIL.otraExperiencia);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('section')?.id).toBe('experiencia');
    const listas = el.querySelectorAll('ol');
    expect(listas).toHaveLength(2);
    expect(listas[0].querySelectorAll('li')).toHaveLength(3);
    expect(listas[1].querySelectorAll('li')).toHaveLength(4);
    expect(listas[0].querySelectorAll('li.hito--actual')).toHaveLength(1);
    expect(listas[1].querySelectorAll('li.hito--actual')).toHaveLength(1);
    expect(el.textContent).toContain(PERFIL.otraExperiencia);
  });
});
