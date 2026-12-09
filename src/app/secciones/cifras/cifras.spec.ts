import { TestBed } from '@angular/core/testing';
import { Cifras } from './cifras';
import { PERFIL } from '../../data/perfil';

describe('Cifras', () => {
  it('pinta las cuatro cifras reales', () => {
    const fixture = TestBed.createComponent(Cifras);
    fixture.componentRef.setInput('cifras', PERFIL.cifras);
    fixture.detectChanges();
    const items = (fixture.nativeElement as HTMLElement).querySelectorAll('li');
    expect(items).toHaveLength(4);
    expect(items[0].textContent).toContain('3');
    expect(items[0].textContent).toContain('prácticas en');
  });
});
