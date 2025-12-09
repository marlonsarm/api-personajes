import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SimpsonsCharacter, SimpsonsListResponse } from '../models/simpsons.model';

@Injectable({
  providedIn: 'root'
})
export class SimpsonsApiService {
  private base = 'https://thesimpsonsapi.com/api/characters';

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<SimpsonsListResponse> {
    return this.http.get<SimpsonsListResponse>(this.base);
  }

  getCharacterById(id: number | string): Observable<SimpsonsCharacter> {
    return this.http.get<SimpsonsCharacter>(`${this.base}/${id}`);
  }
}

