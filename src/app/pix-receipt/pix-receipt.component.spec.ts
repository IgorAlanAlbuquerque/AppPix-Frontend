import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PixReceiptComponent } from './pix-receipt.component';

describe('PixReceiptComponent', () => {
  let fixture: ComponentFixture<PixReceiptComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PixReceiptComponent);
    fixture.componentRef.setInput('amount', 1234.5);
    fixture.componentRef.setInput('recipientName', 'Igor A.');
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should format the amount in reais', () => {
    expect(element.querySelector('strong')?.textContent).toMatch(/^R\$\s1\.234,50$/);
  });

  it('should render only the recipient when no optional detail is given', () => {
    expect(element.querySelectorAll('dl > div').length).toBe(1);
    expect(element.querySelector('dd')?.textContent).toBe('Igor A.');
  });

  it('should render the optional details', async () => {
    fixture.componentRef.setInput('institution', 'Nubank');
    fixture.componentRef.setInput('pixKey', 'i*****a@email.com');
    fixture.componentRef.setInput('completedAt', new Date(2023, 9, 24, 14, 35));
    fixture.componentRef.setInput('transactionId', 'E123');
    await fixture.whenStable();

    const details = [...element.querySelectorAll('dd')].map((dd) => dd.textContent?.trim());
    expect(details.length).toBe(5);
    expect(details).toEqual(expect.arrayContaining(['Nubank', 'i*****a@email.com', 'E123']));
    expect(element.querySelector('time')?.textContent).toMatch(/24 de outubro de 2023.*14:35/);
  });

  it('should describe a scheduled transfer, keeping the exact day', async () => {
    fixture.componentRef.setInput('scheduledDate', '2030-01-15');
    await fixture.whenStable();
    expect(element.querySelector('h1')?.textContent).toContain('Agendada');
    expect(element.querySelector('header')?.textContent).not.toContain('instantaneamente');
    expect(element.querySelector('time')?.textContent).toBe('15 de janeiro de 2030');
  });

  it('should hide the icons from assistive technology', () => {
    const icons = [...element.querySelectorAll('.material-symbols-outlined')];
    expect(icons.map((icon) => icon.getAttribute('aria-hidden'))).toEqual(['true', 'true']);
  });

  it('should emit back when the button is clicked', () => {
    const back = vi.fn();
    fixture.componentInstance.back.subscribe(back);
    element.querySelector('button')!.click();
    expect(back).toHaveBeenCalledOnce();
  });
});
