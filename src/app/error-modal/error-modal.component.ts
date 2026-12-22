import { Component, ElementRef, afterNextRender, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-error-modal',
  styleUrl: './error-modal.component.css',
  templateUrl: './error-modal.component.html',
  host: {
    // Evita que title="..." vire também o tooltip nativo do elemento host.
    '[attr.title]': 'null',
  },
})
export class ErrorModal {
  readonly title = input.required<string>();
  readonly message = input.required<string>();

  /** Emitido após o fechamento, seja pelo botão ou pela tecla ESC. */
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    // showModal() (e não o atributo open) ativa o foco preso, a tecla ESC e o backdrop.
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }
}
