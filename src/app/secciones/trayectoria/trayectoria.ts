import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { Hito } from '../../data/perfil';

@Component({
  selector: 'app-trayectoria',
  imports: [NgTemplateOutlet],
  templateUrl: './trayectoria.html',
  styleUrl: './trayectoria.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Trayectoria {
  readonly experiencia = input.required<Hito[]>();
  readonly formacion = input.required<Hito[]>();
  readonly otraExperiencia = input.required<string>();
}
