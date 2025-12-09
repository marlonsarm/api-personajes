import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SimpsonsApiService } from '../../services/simpsons-api.service';

@Component({
  selector: 'app-simpsons-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './simpsons.list.component.html',
  styleUrls: ['./simpsons.list.component.scss']
})
export class SimpsonsListComponent {
  characters: any[] = [];

  constructor(private api: SimpsonsApiService) {}

  ngOnInit() {
    this.api.getCharacters().subscribe({
      next: (data: any) => {
        console.log('📌 DATA COMPLETA:', data);
        this.characters = data.results || [];
        console.log('👉 PRIMER PERSONAJE:', this.characters[0]);
      },
      error: err => {
        console.error('Error cargando Simpsons:', err);
      }
    });
  }
}
