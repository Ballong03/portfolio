import { TestBed } from '@angular/core/testing';
import { Avatar } from './avatar';

describe('Avatar', () => {
  it('es una imagen accesible con su descripción', () => {
    const fixture = TestBed.createComponent(Avatar);
    fixture.detectChanges();
    const svg = (fixture.nativeElement as HTMLElement).querySelector('svg.avatar__dibujo')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Ilustración de Diego Ballonga');
  });
});
