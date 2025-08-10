import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PopUpMessageService {
  showMessage = signal(false);
  messageTitle = signal('');
  messageDescription = signal('');
  messageConfirmation = signal(false);

  reset() {
    this.showMessage.set(false);
    this.messageTitle.set('');
    this.messageDescription.set('');
    this.messageConfirmation.set(false);
  }

  show(title: string, description: string) {
    this.showMessage.set(true);
    this.messageTitle.set(title);
    this.messageDescription.set(description);
  }

  close() {
    this.showMessage.set(false);
  }
}
