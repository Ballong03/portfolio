import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Perfil } from '../../data/perfil';

@Component({
  selector: 'app-cabecera',
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cabecera {
  readonly perfil = input.required<Perfil>();
  protected readonly menuAbierto = signal(false);

  protected readonly enlaces = [
    { texto: 'Inicio', href: '#inicio' },
    { texto: 'Tecnologías', href: '#stack' },
    { texto: 'Proyectos', href: '#proyectos' },
    { texto: 'Experiencia', href: '#experiencia' },
  ];

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  protected cerrarMenu(): void {
    this.menuAbierto.set(false);
  }
}
