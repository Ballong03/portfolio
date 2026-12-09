import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERFIL } from './data/perfil';
import { Cabecera } from './secciones/cabecera/cabecera';
import { Cifras } from './secciones/cifras/cifras';
import { Contacto } from './secciones/contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [Cabecera, Cifras, Contacto],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly perfil = PERFIL;
}
