import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Guía de estudio (documento completo, sin modificaciones).
 * Solo se llega por URL (#/guia-estudio): no hay pestaña ni enlace en la navegación.
 * El contenido es HTML semántico para que el lector de pantalla / TTS del navegador lo lea completo.
 */
@Component({
  selector: 'app-guia-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './guia.page.html',
})
export class GuiaPage {}
