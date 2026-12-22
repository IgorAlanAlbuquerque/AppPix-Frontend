import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';

const currencyFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dateTimeFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeStyle: 'short' });
// Datas no formato yyyy-mm-dd são interpretadas em UTC; formatar em UTC preserva o dia.
const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone: 'UTC' });

@Component({
  selector: 'app-pix-receipt',
  styleUrl: './pix-receipt.component.css',
  templateUrl: './pix-receipt.component.html',
})
export class PixReceiptComponent {
  /** Valor transferido, em reais. */
  readonly amount = input.required<number>();

  // Detalhes opcionais: a linha só aparece quando o dado é informado.
  readonly recipientName = input<string>();
  readonly institution = input<string>();
  /** Exibida como recebida; mascare antes de passar, se necessário. */
  readonly pixKey = input<string>();
  /** Data de agendamento (yyyy-mm-dd). Quando informada, o comprovante é de agendamento. */
  readonly scheduledDate = input<string>();
  readonly completedAt = input<Date>();
  readonly transactionId = input<string>();

  /** Emitido ao clicar em "Voltar ao Início". */
  readonly back = output<void>();

  protected readonly formattedAmount = computed(() => currencyFormat.format(this.amount()));
  protected readonly formattedDate = computed(() => {
    const date = this.completedAt();
    return date && dateTimeFormat.format(date);
  });
  protected readonly formattedScheduledDate = computed(() => {
    const date = this.scheduledDate();
    return date && dateFormat.format(new Date(date));
  });

  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  constructor() {
    // O comprovante substitui a tela anterior: o foco no título o anuncia a leitores de tela.
    afterNextRender({ write: () => this.heading().nativeElement.focus() });
  }
}
