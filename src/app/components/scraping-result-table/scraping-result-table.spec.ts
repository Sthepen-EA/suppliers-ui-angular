import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrapingResultTable } from './scraping-result-table';

describe('ScrapingResultTable', () => {
  let component: ScrapingResultTable;
  let fixture: ComponentFixture<ScrapingResultTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrapingResultTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrapingResultTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
