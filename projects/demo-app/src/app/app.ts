import { Component, signal, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { Button, Card, Select, SelectOption, Table, type TableAction } from 'ui-lib';
import { RickMorty, type Personaje, type Episodio, type Ubicacion } from './service/rick-morty';

@Component({
  imports: [Button, Card, Select, Table],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('demo-app');

  recursos = [
    { label: 'Personajes', value: 'character' },
    { label: 'Episodios', value: 'episode' },
    { label: 'Ubicaciones', value: 'location' }
  ];

  mostrarRecurso(opcion: SelectOption) {
    this.rickMorty.estadoSeleccionado.set('');
    console.log(opcion);
    this.rickMorty.recursoSeleccionado.set(opcion.value)

    if (opcion.value === 'character') {
      this.rickMorty.cargarPersonajes();
    } else if (opcion.value === 'episode') {
      this.rickMorty.cargarEpisodios();
    } else {
      this.rickMorty.cargarUbicaciones();
    }
  }

  columnas = [
    { key: 'name', header: 'Nombre' },
    { key: 'status', header: 'Estado' }
  ]

  mostrarAccion(evento: TableAction<Personaje | Episodio | Ubicacion>) {
    console.log(evento);
    if (evento.action === 'view') {
      this.elementoSeleccionado.set(evento.row);
    } else if (evento.action === 'delete') {
      const confirmado = window.confirm(
        `¿Deseas eliminar a ${evento.row.name}?`
      );

      if (confirmado) {
        console.log('Eliminación confirmada:', evento.row);
      }
    }
  }

  protected readonly rickMorty = inject(RickMorty);

  constructor() {
    this.rickMorty.cargarPersonajes();
  }

  elementoSeleccionado = signal<Personaje | Episodio | Ubicacion | null>(null);

  estados = [
    { label: 'Todos', value: '' },
    { label: 'Vivos', value: 'alive' },
    { label: 'Muertos', value: 'dead' },
    { label: 'Desconocido', value: 'unknown' }
  ]

  cambiarEstado(opcion: SelectOption) {
    this.rickMorty.estadoSeleccionado.set(opcion.value);
    this.rickMorty.cargarPersonajes();
  }

  columnasEpisodios = [
    { key: 'name', header: 'Nombre' },
    { key: 'episode', header: 'Episodio' }
  ]

  columnasUbicaciones = [
    { key: 'name', header: 'Nombre' },
    { key: 'type', header: 'Tipo' },
    { key: 'dimension', header: 'Dimension' }
  ]

  columnasActuales = computed(() => {
    const seleccion = this.rickMorty.recursoSeleccionado();
    if (seleccion === 'episode') {
      return this.columnasEpisodios;
    } else if (seleccion === 'location') {
      return this.columnasUbicaciones;
    } else {
      return this.columnas;
    }
  });

  filasActuales = computed<(Personaje | Episodio | Ubicacion)[]>(() => {
    const seleccion = this.rickMorty.recursoSeleccionado();
    if (seleccion === 'character') {
      return this.rickMorty.personajes();
    } else if (seleccion === 'episode') {
      return this.rickMorty.episodios();
    } else {
      return this.rickMorty.ubicaciones();
    }
  });

  cerrarDetalle() {
    this.elementoSeleccionado.set(null);
  }

}