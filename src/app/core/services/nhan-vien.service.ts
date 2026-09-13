import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { NhanVien, NhanVienCreate, NhanVienUpdate } from '../models/nhan-vien.model';

@Injectable({
    providedIn: 'root'
})
export class NhanVienService {

    private apiUrl = `${environment.apiUrl}/NhanVien`;

    constructor(private http: HttpClient) { }

    getDangLamViec() {
        return this.http.get<any[]>(
            `${this.apiUrl}/dang-lam-viec`
        );
    }

    getAll(): Observable<NhanVien[]> {
        return this.http.get<NhanVien[]>(this.apiUrl);
    }

    getById(id: number): Observable<NhanVien> {
        return this.http.get<NhanVien>(`${this.apiUrl}/${id}`);
    }

    create(data: NhanVienCreate): Observable<NhanVien> {
        return this.http.post<NhanVien>(this.apiUrl, data);
    }

    update(id: number, data: NhanVienUpdate): Observable<NhanVien> {
        return this.http.put<NhanVien>(`${this.apiUrl}/${id}`, data);
    }
}