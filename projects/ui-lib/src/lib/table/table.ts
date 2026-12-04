import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { Button } from '../button/button';

export interface TableColumn {
  key: string;
  header: string;
}

export interface TableAction<T> {
  action: 'view' | 'delete';
  row: T;
}

@Component({
  imports: [Button],
  selector: 'ui-table',
  styleUrl: './table.css',
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Table<T> {

  /** Las claves de las columnas deben coincidir con las propiedades de las filas. */
  columns = input<TableColumn[]>([]);

  /** Admite distintos tipos de registros sin depender de una estructura específica. */
  rows = input<T[]>([]);

  /** Muestra filas de carga mientras se obtienen los datos. */
  loading = input<boolean>(false);

  /** Mensaje personalizable cuando no hay resultados ni errores. */
  emptyMessage = input<string>('No hay datos disponibles');

  /** Si contiene un mensaje y no hay una carga en curso, se muestra el estado de error. */
  errorMessage = input<string | null>(null);

  /** Delega al componente padre el manejo de la acción sobre el registro seleccionado. */
  actionTriggered = output<TableAction<T>>();

  /**
   * Obtiene el valor de una propiedad para mostrarlo en la tabla.
   * @param row Registro de la fila.
   * @param key Clave definida en la columna.
   * @returns Valor convertido a texto o una cadena vacía si la propiedad no existe.
   */
  obtenerValor(row: T, key: string): string {
    if (typeof row === 'object' && row !== null && key in row) {
      const registro = row as Record<string, unknown>;
      const dato = registro[key];
      return String(dato);
    }
    return '';
  }
}