import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ISupplier } from "../interfaces/supplier";
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class Supplier {
  apiUrl = environment.baseUrl + "/suppliers/";
  http = inject(HttpClient);

  getAll() {
    return this.http.get<ISupplier[]>(this.apiUrl);
  }

  create(supplier: ISupplier) {
    return this.http.post<ISupplier>(this.apiUrl, supplier);
  }

  update(supplier: ISupplier) {
    return this.http.put<ISupplier>(this.apiUrl + supplier.id, supplier);
  }

  delete(id: number) {
    return this.http.delete(this.apiUrl + id);
  }
}
