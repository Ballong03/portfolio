import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Proyecto } from '../../data/perfil';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Proyectos {
  readonly proyectos = input.required<Proyecto[]>();
}
