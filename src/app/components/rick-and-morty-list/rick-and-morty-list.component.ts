import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { RickAndMortyApiService } from '../../services/rick-and-morty-api.service';

@Component({
  selector: 'app-rick-and-morty-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rick-and-morty-list.component.html',
  styleUrls: ['./rick-and-morty-list.component.scss']
})
export class RickAndMortyListComponent {

  characters: any[] = [];

  constructor(private api: RickAndMortyApiService) {}

  ngOnInit() {
    this.api.getCharacters().subscribe((data: any) => {
      this.characters = data.results;
    });
  }

}


