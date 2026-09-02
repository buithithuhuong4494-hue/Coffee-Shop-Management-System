import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  DonHang,
  DonHangCreate
} from '../models/don-hang.model';

@Injectable({
  providedIn: 'root'
})
export class DonHangService {

  private apiUrl = `${environment.apiUrl}/DonHang`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<DonHang[]> {
    return this.http.get<DonHang[]>(this.apiUrl);
  }

  create(data: DonHangCreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}