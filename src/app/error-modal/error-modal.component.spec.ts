import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorModal } from './error-modal.component';

@Component({
  imports: [ErrorModal],
  template: `
    @if (open()) {
      <app-error-modal
        title="Falha no Pix"
        message="Saldo insuficiente."
        (closed)="open.set(false)"
      />
    }
  `,
})
class Host {
  readonly open = signal(true);
}

describe('ErrorModal', () => {
  let fixture: ComponentFixture<Host>;
  let element: HTMLElement;
  let dialog: HTMLDialogElement;

  beforeEach(async () => {
    // O jsdom não implementa showModal()/close().
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    });

    fixture = TestBed.createComponent(Host);
    element = fixture.nativeElement;
    await fixture.whenStable();
    dialog = element.querySelector('dialog')!;
  });

  it('should open as a modal labelled by title and message', () => {
    expect(dialog.showModal).toHaveBeenCalledOnce();
    expect(dialog.getAttribute('role')).toBe('alertdialog');

    const textOf = (attribute: string) =>
      element.querySelector(`#${dialog.getAttribute(attribute)}`)?.textContent;
    expect(textOf('aria-labelledby')).toBe('Falha no Pix');
    expect(textOf('aria-describedby')).toBe('Saldo insuficiente.');
  });

  it('should not leave a native tooltip on the host element', () => {
    expect(element.querySelector('app-error-modal')!.hasAttribute('title')).toBe(false);
  });

  it('should close when the button is clicked', async () => {
    element.querySelector('button')!.click();
    await fixture.whenStable();
    expect(element.querySelector('dialog')).toBeNull();
  });

  it('should notify the parent on the native close event, as fired by ESC', async () => {
    dialog.dispatchEvent(new Event('close'));
    await fixture.whenStable();
    expect(element.querySelector('dialog')).toBeNull();
  });
});
