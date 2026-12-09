import { TestBed } from '@angular/core/testing';
import { Stack } from './stack';
import { PERFIL } from '../../data/perfil';

describe('Stack', () => {
  it('agrupa las tecnologías en tres tarjetas', () => {
    const fixture = TestBed.createComponent(Stack);
    fixture.componentRef.setInput('grupos', PERFIL.stack);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('section')?.id).toBe('stack');
    expect([...el.querySelectorAll('h3')].map((h) => h.textContent?.trim())).toEqual([
      'Front-end',
      'Back-end',
      'Datos y más',
    ]);
  });
});
