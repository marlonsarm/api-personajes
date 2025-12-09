import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DragonballApiService {

  private API = 'https://dragonball-api.com/api/characters';

  constructor(private http: HttpClient) {}

  // devolvemos "any" porque no estamos seguros de la estructura todavía
  getCharacters(): Observable<any> {
    return this.http.get<any>(this.API);
  }
}

