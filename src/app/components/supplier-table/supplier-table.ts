import { Component, computed, effect, inject, signal } from '@angular/core';
import { DeleteIconComponent } from '../icons/delete-icon/delete-icon.component';
import { EditIconComponent } from '../icons/edit-icon/edit-icon.component';
import { ISupplier } from '../../interfaces/supplier';
import { SupplierForm } from '../supplier-form/supplier-form';
import { Supplier } from '../../services/supplier';
import { PopUpMessageService } from '../pop-up-message/pop-up-service';
import { ToastrService } from 'ngx-toastr';
import { SupplierStore } from '../../store/supplier.store';
import { DatePipe } from '@angular/common';
import { LucidEyeIconComponent } from '../icons/lucid-eye/lucid-eye.component';
import { LucidShieldIconComponent } from '../icons/lucid-shield/lucid-shield.component';
import { ScrapingResultTable } from '../scraping-result-table/scraping-result-table';
import { SearchIconComponent } from '../icons/search-icon/question-icon.component';

@Component({
  selector: 'app-supplier-table',
  imports: [
    DeleteIconComponent,
    EditIconComponent,
    SupplierForm,
    DatePipe,
    LucidEyeIconComponent,
    LucidShieldIconComponent,
    ScrapingResultTable,
    SearchIconComponent,
  ],
  templateUrl: './supplier-table.html',
  styleUrl: './supplier-table.css',
})
export class SupplierTable {
  supplierService = inject(Supplier);
  supplierStore = inject(SupplierStore);
  popUpMessageService = inject(PopUpMessageService);
  toastService = inject(ToastrService);

  showForm = false;
  showScreeningTable = false;
  viewMode = false;
  itemToDelete = signal<ISupplier>({} as ISupplier);
  itemToUpdate = signal<ISupplier>({} as ISupplier);

  supplierList = this.supplierStore.supplierList;

  searchTerm = signal('');

  filteredSuppliers = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();

    if (!isNaN(Number(term))) {
      return this.supplierList();
    }

    return this.supplierList().filter((item: ISupplier) => {
      return (
        item.businessName.toLowerCase().includes(term) ||
        item.website.toLowerCase().includes(term) ||
        item.address.toLowerCase().includes(term) ||
        item.country.toLowerCase().includes(term)
      );
    });
  });

  constructor() {
    effect(() => {
      if (
        this.popUpMessageService.messageConfirmation() &&
        this.itemToDelete().id
      ) {
        this.supplierService.delete(this.itemToDelete().id).subscribe(() => {
          this.toastService.success('Supplier deleted successfully.');
          this.supplierStore.updateList();
          this.popUpMessageService.messageConfirmation.set(false);
        });
      }
    });
  }

  viewItem(item: ISupplier) {
    this.itemToUpdate.set(item);
    this.showForm = true;
    this.viewMode = true;
  }

  editItem(item: ISupplier) {
    this.itemToUpdate.set(item);
    this.showForm = true;
    this.viewMode = false;
  }

  deleteItem(item: ISupplier) {
    this.popUpMessageService.show(
      'Are you sure?',
      'You will not be able to recover this supplier.'
    );
    this.itemToDelete.set(item);
  }

  screeningItem(item: ISupplier) {
    this.itemToUpdate.set(item);
    this.showScreeningTable = true;
  }
}
