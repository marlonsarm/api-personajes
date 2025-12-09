import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  RickAndMortyListResponse,
  RickAndMortyCharacter
} from '../models/rick-and-morty.model';

@Injectable({
  providedIn: 'root'
})
export class RickAndMortyApiService {

  private base = 'https://rickandmortyapi.com/api/character';

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<RickAndMortyListResponse> {
    return this.http.get<RickAndMortyListResponse>(this.base);
  }

  getCharacterById(id: number | string): Observable<RickAndMortyCharacter> {
    return this.http.get<RickAndMortyCharacter>(`${this.base}/${id}`);
  }
}
