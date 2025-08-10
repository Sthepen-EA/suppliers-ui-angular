import { inject, Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { IScrapingResponse } from "../interfaces/scraped-result";
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class Scraping {
  apiUrl = environment.scraperUrl + "/api/screening";
  apiKey = environment.apiKey;
  http = inject(HttpClient);

  screening(name: string) {
    const headers = new HttpHeaders({
      "x-api-key": this.apiKey,
    });

    return this.http.get<IScrapingResponse>(`${this.apiUrl}/search`, {
      headers,
      params: { name },
    });
  }
}
