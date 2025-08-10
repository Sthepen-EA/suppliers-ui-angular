import { Component, inject } from '@angular/core';
import { PopUpMessageService } from './pop-up-service';
import { Supplier } from '../../services/supplier';
import { SupplierStore } from '../../store/supplier.store';

@Component({
  selector: 'app-pop-up-message',
  imports: [],
  templateUrl: './pop-up-message.html',
  styleUrl: './pop-up-message.css',
})
export class PopUpMessage {
  popUpMessageService = inject(PopUpMessageService);
  supplierStore = inject(SupplierStore);

  showMessage = this.popUpMessageService.showMessage;
  messageTitle = this.popUpMessageService.messageTitle;
  messageDescription = this.popUpMessageService.messageDescription;
  messageConfirmation = this.popUpMessageService.messageConfirmation;

  delete() {
    this.showMessage.set(false);
    this.messageConfirmation.set(true);
    this.supplierStore.updateList();
  }
}
