import { Component, computed, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type TransactionType = 'received' | 'sent' | 'payment';

export interface Transaction {
  id: string;
  title: string;
  /** Valor em reais, sempre positivo: o sinal exibido vem de `type`. */
  amount: number;
  type: TransactionType;
  /** Data e hora locais em ISO 8601 (yyyy-mm-ddThh:mm). */
  date: string;
}

const currencyFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const monthFormat = new Intl.DateTimeFormat('pt-BR', { month: 'long' });
const timeFormat = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });

/** Ex.: "14 de Março, 14:30". O layout usa o mês com inicial maiúscula. */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  const month = monthFormat.format(date);
  return `${date.getDate()} de ${month[0].toUpperCase()}${month.slice(1)}, ${timeFormat.format(date)}`;
}

@Component({
  selector: 'app-pix-history',
  imports: [RouterLink],
  styleUrl: './pix-history.component.css',
  templateUrl: './pix-history.component.html',
})
export class PixHistoryComponent {
  /** Emitido ao clicar em "Mais opções". */
  readonly moreOptions = output<void>();
  /** Emitido ao clicar em "Gerar Novo Relatório". */
  readonly generateReport = output<void>();

  // Dados mockados: um exemplo de cada variação visual do layout.
  protected readonly transactions = signal<Transaction[]>([
    {
      id: '1',
      title: 'Pix recebido - Erick S.',
      amount: 500,
      type: 'received',
      date: '2026-03-14T14:30',
    },
    {
      id: '2',
      title: 'Transferência enviada - Pagamentos S/A',
      amount: 150,
      type: 'sent',
      date: '2026-03-13T09:15',
    },
    {
      id: '3',
      title: 'Pagamento efetuado - QR Code',
      amount: 42.9,
      type: 'payment',
      date: '2026-03-12T10:20',
    },
  ]);

  protected readonly items = computed(() =>
    this.transactions().map((transaction) => {
      const received = transaction.type === 'received';
      return {
        ...transaction,
        icon: received ? 'arrow_upward' : 'arrow_downward',
        formattedAmount: `${received ? '+' : '-'} ${currencyFormat.format(transaction.amount)}`,
        formattedDate: formatDate(transaction.date),
      };
    }),
  );
}
