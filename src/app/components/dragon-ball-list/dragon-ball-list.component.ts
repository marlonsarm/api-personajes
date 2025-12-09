import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragonballApiService } from '../../services/dragon-ball-api.service';

@Component({
  selector: 'app-dragonball-list',
  standalone: true,
  imports: [NgFor, RouterModule],
  templateUrl: './dragonball-list.component.html',
  styleUrls: ['./dragonball-list.component.scss']
})
export class DragonballListComponent {

  characters: any[] = [];

  constructor(private api: DragonballApiService) {}

  ngOnInit() {
    this.api.getCharacters().subscribe({
      next: data => {
        console.log("🟦 Datos Dragon Ball:", data);
        // Si viene un array lo usamos, si no, agarramos "items"
        if (Array.isArray(data)) {
          this.characters = data;
        } else if (data.items) {
          this.characters = data.items;
        } else if (data.results) {
          this.characters = data.results;
        } else {
          this.characters = [];
        }
      },
      error: err => console.error("❌ ERROR API DragonBall:", err)
    });
  }
}


