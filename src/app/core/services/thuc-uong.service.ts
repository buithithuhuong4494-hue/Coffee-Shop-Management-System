import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  ThucUong,
  ThucUongCreate,
  ThucUongUpdate
} from '../models/thuc-uong.model';

@Injectable({
  providedIn: 'root'
})
export class ThucUongService {

  private apiUrl = `${environment.apiUrl}/ThucUong`;

  constructor(private http: HttpClient) {}

  // Lấy toàn bộ thức uống
  getAll(): Observable<ThucUong[]> {
    return this.http.get<ThucUong[]>(this.apiUrl);
  }

  // Lấy một thức uống theo Id
  getById(id: number): Observable<ThucUong> {
    return this.http.get<ThucUong>(`${this.apiUrl}/${id}`);
  }

  // Thêm thức uống
  create(data: ThucUongCreate): Observable<ThucUong> {
    return this.http.post<ThucUong>(this.apiUrl, data);
  }

  // Sửa thức uống
  update(id: number, data: ThucUongUpdate): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }
}