import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'ui-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Button {

  /** Texto visible que identifica la acción del botón. */
  label = input<string>('');

  /** Permite diferenciar acciónes principales, secundarias y destructivas */
  variant = input<'primary' | 'secondary' | 'danger'>('primary');

  /** Ajusta el espacio del botón según el contexto en el que se utiliza */
  size = input<'sm' | 'md' | 'lg'>('md');

  /** Impide la interacción cuando la acción no está disponible */
  disabled = input<boolean>(false);

  /** Muestra un indicador de carga y bloquea nuevas interacciones mientras se procesa una operación. */
  loading = input<boolean>(false);

  /** Emite un evento únicamente si el botón está habilitado y no se encuentra en estado de carga. */
  clicked = output<void>();

  /** Centraliza los estilos visuales para mantener la consistencia entre variantes. */
  clasesVariante = computed(() => {
    const variantes = {
      primary: 'bg-lime-400 text-slate-950 enabled:hover:bg-lime-300',
      secondary: 'bg-lime-400/5 text-lime-300 border border-lime-400/30 enabled:hover:bg-lime-400 enabled:hover:text-slate-950',
      danger: 'bg-red-500/5 text-red-400 border border-red-500/30 enabled:hover:bg-red-400 enabled:hover:text-slate-950'
    };

    return variantes[this.variant()];
  });

  /** Mantiene una distribución consistente del espacio y la tipografía según el tamaño seleccionado. */
  clasesTamano = computed(() => {
    const tamanos = {
      sm: 'text-xs px-3 py-2',
      md: 'text-sm px-5 py-3',
      lg: 'text-base px-6 py-4'
    };

    return tamanos[this.size()];
  });
}
