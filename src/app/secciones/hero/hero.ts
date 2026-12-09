import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Perfil } from '../../data/perfil';
import { Avatar } from '../avatar/avatar';

@Component({
  selector: 'app-hero',
  imports: [Avatar],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly perfil = input.required<Perfil>();
  protected readonly lineasTitular = computed(() => this.perfil().titular.split('\n'));
}
