import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ServicesHeader {
  title: string;
  subtitle: string;
}

export interface ServiceItem {
  _id?: string;
  icon?: string;
  title: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ServicesPageService {

  private apiUrl = 'http://localhost:5000/api/serv';

  constructor(private http: HttpClient) {}

  getServicesPage(): Observable<{ header: ServicesHeader, services: ServiceItem[] }> {
    return this.http.get<{ header: ServicesHeader, services: ServiceItem[] }>(this.apiUrl);
  }

  addService(item: ServiceItem): Observable<any> {
    return this.http.post(`${this.apiUrl}/item`, item);
  }

  deleteService(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/item/${id}`);
  }

  updateHeader(header: ServicesHeader): Observable<any> {
    return this.http.put(`${this.apiUrl}/header`, header);
  }
  updateService(id: string, item: ServiceItem) {
  return this.http.put(`${this.apiUrl}/item/${id}`, item);
}


}
