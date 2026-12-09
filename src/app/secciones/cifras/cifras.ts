import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Cifra } from '../../data/perfil';

@Component({
  selector: 'app-cifras',
  templateUrl: './cifras.html',
  styleUrl: './cifras.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cifras {
  readonly cifras = input.required<Cifra[]>();
}
