import { Component, ChangeDetectionStrategy, input, output, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'ui-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Card {

  /** Encabezado que identifica el contenido proyectado. */
  title = input<string>('');

  /** Puede omitirse cuando el título es suficiente para dar contexto. */
  subtitle = input<string | null>(null);

  /** Permite destacar la tarjeta mediante sombras o bordes según la jerarquía visual. */
  elevation = input<'flat' | 'raised' | 'outlined'>('flat');

  /** Notifica al componente consumidor cuando se pulsa el encabezado, sin afectar al contenido. */
  headerClicked = output<void>();

  /** Agrupa los estilos de elevación para mantener una apariencia consistente. */
  clasesElevacion = computed(() => {
    const elevaciones = {
      flat: 'shadow-none border border-transparent',
      raised: 'shadow-xl shadow-black/40 border border-[#293C38]',
      outlined: 'shadow-none border border-lime-400/40'
    };

    return elevaciones[this.elevation()];
  });
}
