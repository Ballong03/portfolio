import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Perfil } from '../../data/perfil';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contacto {
  readonly perfil = input.required<Perfil>();
}
