import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Orderhistory {

  api = "http://localhost:3000/history";

  constructor(private http: HttpClient) {}

  getOrderHistory(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

}