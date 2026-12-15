import { Component, signal } from '@angular/core';
import { FormField, FormRoot, form, min, required } from '@angular/forms/signals';

interface PixTransfer {
  pixKey: string;
  amount: number | null;
  scheduledDate: string;
}

@Component({
  selector: 'app-pix-transfer',
  imports: [FormField, FormRoot],
  styleUrl: './pix-transfer.component.css',
  templateUrl: './pix-transfer.component.html',
})
export class PixTransferComponent {
  protected readonly transfer = signal<PixTransfer>({
    pixKey: '',
    amount: null,
    scheduledDate: '',
  });

  protected readonly confirmed = signal<PixTransfer | null>(null);

  protected readonly transferForm = form(
    this.transfer,
    (path) => {
      required(path.pixKey, { message: 'Informe a chave Pix.' });
      required(path.amount, { message: 'Informe o valor.' });
      min(path.amount, 0.01, { message: 'O valor deve ser maior que zero.' });
      required(path.scheduledDate, { message: 'Informe a data de agendamento.' });
    },
    {
      submission: {
        // TODO: enviar para a API quando o backend estiver disponível.
        action: async () => this.confirmed.set(this.transfer()),
        onInvalid: (field) => {
          this.confirmed.set(null);
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );
}
