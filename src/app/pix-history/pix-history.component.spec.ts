import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PixHistoryComponent } from './pix-history.component';

describe('PixHistoryComponent', () => {
  let fixture: ComponentFixture<PixHistoryComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(PixHistoryComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  const texts = (selector: string) =>
    [...element.querySelectorAll(selector)].map((node) =>
      node.textContent?.trim().replace(/\s/g, ' '),
    );

  it('should render the three transactions with signed amounts', () => {
    expect(texts('li h3')).toEqual([
      'Pix recebido - Erick S.',
      'Transferência enviada - Pagamentos S/A',
      'Pagamento efetuado - QR Code',
    ]);
    expect(texts('li strong')).toEqual(['+ R$ 500,00', '- R$ 150,00', '- R$ 42,90']);
  });

  it('should format the dates as in the layout', () => {
    expect(texts('time')).toEqual([
      '14 de Março, 14:30',
      '13 de Março, 09:15',
      '12 de Março, 10:20',
    ]);
  });

  it('should use the arrow that matches the transaction type', () => {
    expect(texts('li .material-symbols-outlined')).toEqual([
      'arrow_upward',
      'arrow_downward',
      'arrow_downward',
    ]);
  });

  it('should hide every icon from assistive technology', () => {
    expect(
      element.querySelector('.material-symbols-outlined:not([aria-hidden="true"])'),
    ).toBeNull();
  });

  it('should emit the button actions', () => {
    const moreOptions = vi.fn();
    const generateReport = vi.fn();
    fixture.componentInstance.moreOptions.subscribe(moreOptions);
    fixture.componentInstance.generateReport.subscribe(generateReport);
    element.querySelector<HTMLButtonElement>('button.icon-button')!.click();
    element.querySelector<HTMLButtonElement>('button.report')!.click();
    expect(moreOptions).toHaveBeenCalledOnce();
    expect(generateReport).toHaveBeenCalledOnce();
  });
});
