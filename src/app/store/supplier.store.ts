import { inject, Injectable, signal } from '@angular/core';
import { ISupplier } from '../interfaces/supplier';
import { Supplier } from '../services/supplier';

@Injectable({
  providedIn: 'root',
})
export class SupplierStore {
  supplierSerivce = inject(Supplier);
  supplierList = signal<ISupplier[]>([]);

  updateList() {
    this.supplierSerivce.getAll().subscribe((data) => {
      this.supplierList.set(data);
    });
  }
}
