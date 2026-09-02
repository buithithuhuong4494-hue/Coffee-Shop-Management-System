import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  PhieuXuat,
  PhieuXuatCreate
} from '../models/phieu-xuat.model';

@Injectable({
  providedIn: 'root'
})
export class PhieuXuatService {

  private apiUrl = `${environment.apiUrl}/PhieuXuat`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<PhieuXuat[]> {
    return this.http.get<PhieuXuat[]>(this.apiUrl);
  }

  create(data: PhieuXuatCreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}