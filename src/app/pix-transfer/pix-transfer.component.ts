import { Component, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, min, required } from '@angular/forms/signals';
import { ErrorModal } from '../error-modal/error-modal.component';
import { PixReceiptComponent } from '../pix-receipt/pix-receipt.component';

/** Valor máximo, em reais, de um Pix sem aprovação do gerente. */
const APPROVAL_FREE_LIMIT = 5000;

interface PixTransfer {
  pixKey: string;
  amount: number | null;
  scheduledDate: string;
}

const EMPTY_TRANSFER: PixTransfer = { pixKey: '', amount: null, scheduledDate: '' };

@Component({
  selector: 'app-pix-transfer',
  imports: [ErrorModal, FormField, FormRoot, PixReceiptComponent],
  styleUrl: './pix-transfer.component.css',
  templateUrl: './pix-transfer.component.html',
})
export class PixTransferComponent {
  private readonly injector = inject(Injector);

  protected readonly transfer = signal<PixTransfer>(EMPTY_TRANSFER);

  /** Transferência confirmada; enquanto definida, o comprovante substitui o formulário. */
  protected readonly confirmed = signal<PixTransfer | null>(null);

  protected readonly exceedsLimit = computed(
    () => (this.transfer().amount ?? 0) > APPROVAL_FREE_LIMIT,
  );
  protected readonly limitModalOpen = signal(false);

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
        action: async () => {
          if (this.exceedsLimit()) {
            this.limitModalOpen.set(true);
            return;
          }
          // TODO: enviar para a API quando o backend estiver disponível.
          this.confirmed.set(this.transfer());
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  protected startNewTransfer(): void {
    this.transferForm().reset(EMPTY_TRANSFER);
    this.confirmed.set(null);
    // O campo só volta a existir no DOM após a próxima renderização.
    afterNextRender(
      { write: () => this.transferForm.pixKey().focusBoundControl() },
      { injector: this.injector },
    );
  }
}
