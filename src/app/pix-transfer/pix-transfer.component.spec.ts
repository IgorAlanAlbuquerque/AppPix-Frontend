import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PixTransferComponent } from './pix-transfer.component';

describe('PixTransferComponent', () => {
  let fixture: ComponentFixture<PixTransferComponent>;
  let element: HTMLElement;

  const fill = (id: string, value: string) => {
    const input = element.querySelector<HTMLInputElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };

  const submit = async () => {
    element.querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    // O jsdom não implementa showModal()/close().
    HTMLDialogElement.prototype.showModal = vi.fn();
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.dispatchEvent(new Event('close'));
    });

    fixture = TestBed.createComponent(PixTransferComponent);
    element = fixture.nativeElement;
    document.body.appendChild(element);
    await fixture.whenStable();
  });

  it('should show errors and focus the first invalid field', async () => {
    await submit();
    expect(element.querySelectorAll('form p').length).toBe(3);
    expect(document.activeElement?.id).toBe('chave-pix');
  });

  it('should reject a zero amount', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '0');
    fill('data-agendamento', '2030-01-15');
    await submit();
    expect(element.querySelector('#valor-erro')?.textContent).toContain('maior que zero');
    expect(element.querySelector('app-pix-receipt')).toBeNull();
  });

  it('should replace the form with the receipt', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '10.50');
    fill('data-agendamento', '2030-01-15');
    await submit();
    expect(element.querySelector('form')).toBeNull();
    const receipt = element.querySelector('app-pix-receipt')!;
    expect(receipt.querySelector('strong')?.textContent).toMatch(/^R\$\s10,50$/);
    expect(receipt.textContent).toContain('teste@exemplo.com');
    expect(receipt.textContent).toContain('15 de janeiro de 2030');
    expect(document.activeElement).toBe(receipt.querySelector('h1'));
  });

  it('should return to an empty form when leaving the receipt', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '10.50');
    fill('data-agendamento', '2030-01-15');
    await submit();
    element.querySelector<HTMLButtonElement>('app-pix-receipt button')!.click();
    await fixture.whenStable();

    expect(element.querySelector('app-pix-receipt')).toBeNull();
    const inputs = [...element.querySelectorAll('input')];
    expect(inputs.map((input) => input.value)).toEqual(['', '', '']);
    expect(element.querySelectorAll('form p').length).toBe(0);
    expect(document.activeElement?.id).toBe('chave-pix');
  });

  it('should block a transfer above the limit and show the error modal', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '5000.01');
    fill('data-agendamento', '2030-01-15');
    await submit();
    const dialog = element.querySelector('dialog')!;
    expect(dialog.querySelector('h2')?.textContent).toBe('Limite Excedido');
    expect(dialog.textContent).toContain('aprovadas pelo gerente');
    expect(element.querySelector('app-pix-receipt')).toBeNull();
    expect(element.querySelector('form')).not.toBeNull();

    dialog.querySelector('button')!.click();
    await fixture.whenStable();
    expect(element.querySelector('dialog')).toBeNull();
    expect(element.querySelector<HTMLInputElement>('#valor')!.value).toBe('5000.01');

    await submit();
    expect(element.querySelector('dialog')).not.toBeNull();
  });

  it('should confirm a transfer exactly at the limit', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '5000');
    fill('data-agendamento', '2030-01-15');
    await submit();
    expect(element.querySelector('dialog')).toBeNull();
    expect(element.querySelector('form')).toBeNull();
    expect(element.querySelector('app-pix-receipt')).not.toBeNull();
  });

  it('should not render classes or inline styles', () => {
    expect(element.querySelector('[class], [style]')).toBeNull();
  });
});
