import { Component, ChangeDetectionStrategy, input, output, model } from '@angular/core';
export interface SelectOption { label: string; value: string };

@Component({
  imports: [],
  selector: 'ui-select',
  styleUrl: './select.css',
  templateUrl: './select.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Select {

  /** Cada opción debe tener un valor único para identificar correctamente la selección. */
  readonly options = input<SelectOption[]>([]);

  /** Identifica el propósito del campo dentro de un formulario o filtro. */
  label = input<string>('');

  /** Se muestra mientras no haya una opción seleccionada. */
  placeholder = input<string>('Selecciona una opción');

  /** Bloquea la selección mientras se obtienen las opciones y muestra un indicador de carga. */
  loading = input<boolean>(false);

  /** Restringe la selección independientemente del estado de carga. */
  disabled = input<boolean>(false);

  /** Permite sincronizar el valor seleccionado con el componente padre. */
  value = model<string | null>(null);

  /** Emite la opción completa cuando el usuario selecciona un valor existente. */
  selectionChange = output<SelectOption>();

  /**
  * Actualiza el modelo y notifica el cambio si la opción existe.
  * @param evento Evento de cambio del selector nativo.
  */
  seleccionar(evento: Event) {
    const desplegable = evento.target as HTMLSelectElement;
    this.value.set(desplegable.value)
    const opcion = this.options().find(
      option => option.value === desplegable.value
    );
    if (opcion) {
      this.selectionChange.emit(opcion);
    }
  }
}