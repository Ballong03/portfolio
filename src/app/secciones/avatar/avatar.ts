import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Ilustración de Diego (basada en sus fotos) sobre un círculo, con la tarjeta de código flotante. */
@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.html',
  styleUrl: './avatar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Avatar {}
