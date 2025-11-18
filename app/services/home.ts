import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Socials {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
  whatsapp?: string;
  phone?: string;
  email?: string;
}

export interface HomeD {
  _id?: string;
  backgroundImage: string;
  name: string;
  job: string;
  socials: Socials;
}

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  private apiUrl = 'http://localhost:5000/api/home';

  constructor(private http: HttpClient) { }

  getHome(): Observable<HomeD> {
    return this.http.get<HomeD>(this.apiUrl+'/getData');
  }

  updateHome(id: string, data: HomeD): Observable<HomeD> {
    return this.http.put<HomeD>(`${this.apiUrl}/${id}`, data);
  }

}
