import { Component, inject } from '@angular/core';
import { PopUpMessage } from '../../components/pop-up-message/pop-up-message';
import { SupplierStore } from '../../store/supplier.store';

@Component({
  selector: 'app-main-layout',
  imports: [PopUpMessage],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  supplierStore = inject(SupplierStore);

  constructor() {
    this.supplierStore.updateList();
  }
}
