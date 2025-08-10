import {
  Component,
  effect,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Supplier } from '../../services/supplier';
import { NgClass } from '@angular/common';
import { CloseIconComponent } from '../icons/close-icon/close-icon.component';
import { ToastrService } from 'ngx-toastr';
import { ISupplier } from '../../interfaces/supplier';
import { SupplierStore } from '../../store/supplier.store';
import { PopUpMessageService } from '../pop-up-message/pop-up-service';

@Component({
  selector: 'app-supplier-form',
  imports: [ReactiveFormsModule, NgClass, CloseIconComponent],
  templateUrl: './supplier-form.html',
  styleUrl: './supplier-form.css',
})
export class SupplierForm {
  @Input() itemToUpdate = signal<ISupplier>({} as ISupplier);
  @Input() viewMode = false;
  @Output() showForm = new EventEmitter<boolean>();
  supplierService = inject(Supplier);
  toastService = inject(ToastrService);
  supplierStore = inject(SupplierStore);
  popUpMessageService = inject(PopUpMessageService);

  constructor() {
    effect(() => {
      if (
        this.popUpMessageService.messageConfirmation() &&
        this.itemToUpdate().id
      ) {
        this.updateSupplier();
      } else {
        this.sendingForm = false;
      }
    });
  }

  sendingForm = false;

  form = new FormGroup({
    id: new FormControl(0),
    businessName: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(150),
    ]),
    tradeName: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(150),
    ]),
    taxId: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{11}$/),
    ]),
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9\-\+\s]{6,20}$/),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    website: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/.*)?$/),
    ]),
    address: new FormControl('', [Validators.maxLength(200)]),
    country: new FormControl('', [Validators.required]),
    annualBillingUSD: new FormControl(0, [
      Validators.required,
      Validators.min(0),
    ]),
    lastEditedAt: new FormControl(new Date(), [Validators.required]),
  });

  formItems: any[] = [
    {
      name: 'id',
      label: 'ID',
      placeholder: '1',
      type: 'number',
    },
    {
      name: 'businessName',
      label: 'Business Name',
      placeholder: 'Servicios Integrales Andinos S.R.L.',
      type: 'string',
    },
    {
      name: 'tradeName',
      label: 'Trade Name',
      placeholder: 'SIA Perú',
      type: 'string',
    },
    {
      name: 'taxId',
      label: 'Tax ID',
      placeholder: 20123456788,
      type: 'number',
    },
    {
      name: 'phoneNumber',
      label: 'Phone Number',
      placeholder: '+51 912345678',
      type: 'string',
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'info@siaperu.com',
      type: 'string',
    },
    {
      name: 'website',
      label: 'Website',
      placeholder: 'https://www.siaperu.com',
      type: 'string',
    },
    {
      name: 'address',
      label: 'Address',
      placeholder: 'Jr. Cusco 456, Cercado de Lima, Lima',
      type: 'string',
    },
    {
      name: 'country',
      label: 'Country',
      placeholder: 'Perú',
      type: 'string',
    },
    {
      name: 'annualBillingUSD',
      label: 'Annual Billing USD',
      placeholder: '$ 853200.00',
      type: 'number',
    },
  ];

  ngOnChanges(): void {
    if (this.itemToUpdate().id) {
      this.form.patchValue({
        id: this.itemToUpdate().id,
        businessName: this.itemToUpdate().businessName,
        tradeName: this.itemToUpdate().tradeName,
        taxId: this.itemToUpdate().taxId,
        phoneNumber: this.itemToUpdate().phoneNumber,
        email: this.itemToUpdate().email,
        website: this.itemToUpdate().website,
        address: this.itemToUpdate().address,
        country: this.itemToUpdate().country,
        annualBillingUSD: this.itemToUpdate().annualBillingUSD,
      });
    }
  }

  ngOnDestroy(): void {
    this.itemToUpdate.set({} as ISupplier);
  }

  sendForm() {
    if (this.itemToUpdate().id) {
      this.popUpMessageService.show(
        'Save Changes?',
        `This will update the supplier's information with your latest changes.`
      );
    } else {
      this.createNewSupplier();
    }
  }

  createNewSupplier() {
    if (!this.validateForm()) {
      return;
    }
    this.sendingForm = true;

    this.supplierService.create(this.form.value as ISupplier).subscribe({
      next: () => {
        this.toastService.success('Supplier created successfully.');
        this.sendingForm = false;
        this.supplierStore.updateList();
        this.form.reset();
      },
      error: (err) => {
        console.log(err);
        this.sendingForm = false;
      },
    });
  }

  updateSupplier() {
    if (!this.validateForm()) {
      return;
    }
    this.sendingForm = true;

    this.supplierService.update(this.form.value as ISupplier).subscribe({
      next: () => {
        this.toastService.success('Supplier updated successfully.');
        this.sendingForm = false;
        this.supplierStore.updateList();
        this.popUpMessageService.messageConfirmation.set(false);
        this.showForm.emit(false);
        this.form.reset();
      },
      error: (err) => {
        console.log(err);
        this.sendingForm = false;
      },
    });
  }

  validateForm(): boolean {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      const controls = this.form.controls;

      for (const key in controls) {
        const control = controls[key as keyof typeof controls];
        if (control.invalid) {
          const errors = control.errors;

          if (errors?.['required']) {
            this.toastService.error(
              `Please fill in the "${this.getLabel(
                key
              )}" field before continuing.`
            );
          }

          if (errors?.['minlength']) {
            this.toastService.error(
              `"${this.getLabel(key)}" must be at least ${
                errors['minlength'].requiredLength
              } characters long.`
            );
          }

          if (errors?.['maxlength']) {
            this.toastService.error(
              `"${this.getLabel(key)}" cannot exceed ${
                errors['maxlength'].requiredLength
              } characters.`
            );
          }

          if (errors?.['min']) {
            this.toastService.error(
              `"${this.getLabel(key)}" must be greater than or equal to ${
                errors['min'].min
              }.`
            );
          }

          if (errors?.['max']) {
            this.toastService.error(
              `"${this.getLabel(key)}" must be less than or equal to ${
                errors['max'].max
              }.`
            );
          }

          if (errors?.['pattern']) {
            switch (key) {
              case 'taxId':
                this.toastService.error(
                  `"${this.getLabel(
                    key
                  )}" must contain exactly 11 numeric digits.`
                );
                break;
              case 'phoneNumber':
                this.toastService.error(
                  `"${this.getLabel(
                    key
                  )}" must be a valid phone number (6 to 20 digits).`
                );
                break;
              case 'email':
                this.toastService.error(
                  `"${this.getLabel(key)}" must be a valid email address.`
                );
                break;
              case 'website':
                this.toastService.error(
                  `"${this.getLabel(
                    key
                  )}" must be a valid URL (example: https://mywebsite.com).`
                );
                break;
              default:
                this.toastService.error(
                  `"${this.getLabel(key)}" has an invalid format.`
                );
            }
          }
        }
      }

      return false;
    }

    return true;
  }

  getLabel(field: string): string {
    const labels: { [key: string]: string } = {
      businessName: 'Business Name',
      tradeName: 'Trade Name',
      taxId: 'Tax ID',
      phoneNumber: 'Phone Number',
      email: 'Email Address',
      website: 'Website',
      address: 'Address',
      country: 'Country',
      annualBillingUSD: 'Annual Billing (USD)',
      lastEditedAt: 'Last Edited Date',
    };

    return labels[field] || field;
  }
}
