import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/** Presentación del pitch embebida desde Canva (conserva las animaciones y pantalla completa del visor de Canva). */
@Component({
  selector: 'app-presentacion-canva',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="canva-marco">
      <iframe
        [src]="url"
        loading="lazy"
        allowfullscreen
        allow="fullscreen"
        title="Presentación de Urgentia 360 en Canva"
      ></iframe>
    </div>
    <p class="texto-suave canva-nota">
      Presentación interactiva con animaciones; usa los controles del visor para avanzar o verla en pantalla completa.
      <a href="https://www.canva.com/design/DAHcdFZ3Bu4/d1sThkuhOsArMSR6i4r94g/view" target="_blank" rel="noopener">Abrir en Canva →</a>
    </p>
  `,
})
export class PresentacionCanva {
  protected readonly url: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    'https://www.canva.com/design/DAHcdFZ3Bu4/d1sThkuhOsArMSR6i4r94g/view?embed',
  );
}
