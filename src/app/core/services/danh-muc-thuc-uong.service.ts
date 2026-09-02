import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import {
  DanhMucThucUong,
  DanhMucThucUongCreate,
  DanhMucThucUongUpdate
} from '../models/danh-muc-thuc-uong.model';

@Injectable({
  providedIn: 'root'
})
export class DanhMucThucUongService {

  private apiUrl = `${environment.apiUrl}/DanhMucThucUong`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<DanhMucThucUong[]> {
    return this.http.get<DanhMucThucUong[]>(this.apiUrl);
  }

  create(data: DanhMucThucUongCreate): Observable<DanhMucThucUong> {
    return this.http.post<DanhMucThucUong>(this.apiUrl, data);
  }

  update(
    id: number,
    data: DanhMucThucUongUpdate
  ): Observable<DanhMucThucUong> {
    return this.http.put<DanhMucThucUong>(
      `${this.apiUrl}/${id}`,
      data
    );
  }
}