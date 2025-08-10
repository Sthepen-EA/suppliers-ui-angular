export interface IScrapingResponse {
  hits: number;
  results: IScrapedItem[];
}

export interface IScrapedItem {
  entity: string;
  jurisdiction: string;
  linkedTo: string;
  dataFrom: string;
}
