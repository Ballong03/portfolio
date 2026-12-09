import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GrupoStack } from '../../data/perfil';

@Component({
  selector: 'app-stack',
  templateUrl: './stack.html',
  styleUrl: './stack.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stack {
  readonly grupos = input.required<GrupoStack[]>();
}
