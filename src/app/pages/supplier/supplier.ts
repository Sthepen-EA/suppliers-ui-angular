import { Component, inject } from '@angular/core';
import { SupplierTable } from '../../components/supplier-table/supplier-table';
import { SupplierForm } from '../../components/supplier-form/supplier-form';
import { Supplier } from '../../services/supplier';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-supplier',
  imports: [SupplierTable, SupplierForm, NgClass],
  templateUrl: './supplier.html',
  styleUrl: './supplier.css',
})
export class SupplierPage {
  showSupplierTable = false;
  supplierService = inject(Supplier);
}
