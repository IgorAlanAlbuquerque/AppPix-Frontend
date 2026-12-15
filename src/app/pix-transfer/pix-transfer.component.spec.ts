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
    expect(element.querySelector('[role=status] p')).toBeNull();
  });

  it('should confirm a valid transfer', async () => {
    fill('chave-pix', 'teste@exemplo.com');
    fill('valor', '10.50');
    fill('data-agendamento', '2030-01-15');
    await submit();
    expect(element.querySelector('[role=status]')?.textContent).toContain('teste@exemplo.com');
  });

  it('should not render classes or inline styles', () => {
    expect(element.querySelector('[class], [style]')).toBeNull();
  });
});
