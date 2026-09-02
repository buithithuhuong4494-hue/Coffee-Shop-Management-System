import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  HoaDon,
  ThanhToanRequest
} from '../models/hoa-don.model';

@Injectable({
  providedIn: 'root'
})
export class HoaDonService {

  private apiUrl = `${environment.apiUrl}/HoaDon`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<HoaDon[]> {
    return this.http.get<HoaDon[]>(this.apiUrl);
  }

  getById(id: number): Observable<HoaDon> {
    return this.http.get<HoaDon>(`${this.apiUrl}/${id}`);
  }

  thanhToan(
    donHangId: number,
    data: ThanhToanRequest
  ): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/${donHangId}/thanhtoan`,
      data
    );
  }
}