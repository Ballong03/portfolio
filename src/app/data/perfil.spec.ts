import { PERFIL } from './perfil';

describe('PERFIL', () => {
  it('tiene los datos de contacto de Diego', () => {
    expect(PERFIL.nombre).toBe('Diego Ballonga Padilla');
    expect(PERFIL.email).toBe('diegoballonga@gmail.com');
    expect(PERFIL.github).toBe('https://github.com/Ballong03');
    expect(PERFIL.linkedin).toBe('https://www.linkedin.com/in/diegoballonga/');
    expect(PERFIL.cv).toBe('/cv/Diego-Ballonga-Padilla-CV.pdf');
  });

  it('no publica el teléfono ni porcentajes de habilidad', () => {
    const texto = JSON.stringify(PERFIL);
    expect(texto).not.toMatch(/\+34|tel:|\b[67]\d{2} ?\d{2} ?\d{2} ?\d{2}\b/);
    expect(texto).not.toContain('%');
  });

  it('tiene tres proyectos y solo Zaragoza a Paso es destacado y con enlaces', () => {
    expect(PERFIL.proyectos).toHaveLength(3);
    const [zap, ...empresa] = PERFIL.proyectos;
    expect(zap.nombre).toBe('Zaragoza a Paso');
    expect(zap.destacado).toBe(true);
    expect(zap.enlaces.map((e) => e.url)).toEqual([
      'https://zaragoza-a-paso.vercel.app',
      'https://github.com/Ballong03/zaragoza-accesible',
    ]);
    for (const p of empresa) {
      expect(p.destacado).toBe(false);
      expect(p.enlaces).toEqual([]);
      expect(p.nota).toBe('Proyecto de empresa, código privado');
    }
  });

  it('tiene cifras reales, 8 tecnologías y la trayectoria completa', () => {
    expect(PERFIL.cifras.map((c) => c.valor)).toEqual(['3', '2', '1', '6']);
    expect(PERFIL.tecnologias).toHaveLength(8);
    expect(PERFIL.experiencia).toHaveLength(3);
    expect(PERFIL.experiencia.map((h) => h.actual)).toEqual([true, false, false]);
    expect(PERFIL.formacion).toHaveLength(4);
  });
});
