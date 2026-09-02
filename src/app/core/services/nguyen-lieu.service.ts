import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  NguyenLieu,
  NguyenLieuCreate,
  NguyenLieuUpdate
} from '../models/nguyen-lieu.model';

@Injectable({
  providedIn: 'root'
})
export class NguyenLieuService {

  private apiUrl = `${environment.apiUrl}/NguyenLieu`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<NguyenLieu[]> {
    return this.http.get<NguyenLieu[]>(this.apiUrl);
  }

  getById(id: number): Observable<NguyenLieu> {
    return this.http.get<NguyenLieu>(`${this.apiUrl}/${id}`);
  }

  create(data: NguyenLieuCreate): Observable<NguyenLieu> {
    return this.http.post<NguyenLieu>(this.apiUrl, data);
  }

  update(id: number, data: NguyenLieuUpdate): Observable<NguyenLieu> {
    return this.http.put<NguyenLieu>(`${this.apiUrl}/${id}`, data);
  }
}