import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RickAndMortyApiService } from '../../services/rick-and-morty-api.service';

@Component({
  selector: 'app-rick-and-morty-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rick-and-morty-detail.component.html',
  styleUrls: ['./rick-and-morty-detail.component.scss']
})
export class RickAndMortyDetailComponent {

  character: any;

  constructor(
    private route: ActivatedRoute,
    private api: RickAndMortyApiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.api.getCharacterById(id).subscribe(data => {
        this.character = data;
      });
    }
  }
}
