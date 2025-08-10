import {
  Component,
  EventEmitter,
  inject,
  Input,
  Output,
  signal,
} from '@angular/core';
import { IScrapingResponse } from '../../interfaces/scraped-result';
import { NgClass } from '@angular/common';
import { Scraping } from '../../services/scraping';
import { CloseIconComponent } from '../icons/close-icon/close-icon.component';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-scraping-result-table',
  imports: [NgClass, CloseIconComponent],
  templateUrl: './scraping-result-table.html',
  styleUrl: './scraping-result-table.css',
})
export class ScrapingResultTable {
  @Input() supplierName: string = '';
  @Output() hideTable: EventEmitter<boolean> = new EventEmitter<boolean>();

  scrapingService = inject(Scraping);
  toastService = inject(ToastrService);

  isLoading = false;

  scrapingReponse = signal<IScrapingResponse>({} as IScrapingResponse);

  screening() {
    this.isLoading = true;

    this.scrapingService.screening(this.supplierName).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.scrapingReponse.set(res as IScrapingResponse);
      },
      error: (err) => {
        this.isLoading = false;
        this.toastService.error(err.error.message);
      },
    });
  }

  closeTable() {
    this.hideTable.emit(true);
  }
}
