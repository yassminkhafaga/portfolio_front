import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Career {
  title: string;
  period: string;
  description: string;
}

export interface AboutD {
  _id?: string;
  header: string;
  description: string;
  imageUrl: string;
  career: Career[];
}

@Injectable({
  providedIn: 'root'
})
export class AboutService {

  private apiUrl = 'http://localhost:5000/api/about';

  constructor(private http: HttpClient) { }

  getAbout(): Observable<AboutD> {
    return this.http.get<AboutD>(this.apiUrl);
  }

  updateAbout( data: AboutD): Observable<AboutD> {
    return this.http.post<AboutD>(`${this.apiUrl}`, data);
  }

}
