import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERFIL } from './data/perfil';
import { Cabecera } from './secciones/cabecera/cabecera';
import { Hero } from './secciones/hero/hero';
import { Cifras } from './secciones/cifras/cifras';
import { Stack } from './secciones/stack/stack';
import { Proyectos } from './secciones/proyectos/proyectos';
import { Trayectoria } from './secciones/trayectoria/trayectoria';
import { Contacto } from './secciones/contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [Cabecera, Hero, Cifras, Stack, Proyectos, Trayectoria, Contacto],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly perfil = PERFIL;
}
