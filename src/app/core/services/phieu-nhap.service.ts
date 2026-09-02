import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  PhieuNhapComponent,
  PhieuNhapCreate
} from '../models/phieu-nhap.model';

@Injectable({
  providedIn: 'root'
})
export class PhieuNhapService {

  private apiUrl = `${environment.apiUrl}/PhieuNhap`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<PhieuNhapComponent[]> {
    return this.http.get<PhieuNhapComponent[]>(this.apiUrl);
  }

  create(data: PhieuNhapCreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}