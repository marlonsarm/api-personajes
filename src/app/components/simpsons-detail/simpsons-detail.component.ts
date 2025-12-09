import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SimpsonsApiService } from '../../services/simpsons-api.service';

@Component({
  selector: 'app-simpsons-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './simpsons.detail.component.html',
  styleUrls: ['./simpsons.detail.component.scss']
})
export class SimpsonsDetailComponent {
  character: any;

  constructor(private route: ActivatedRoute, private api: SimpsonsApiService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getCharacterById(id).subscribe(data => {
        this.character = data;
      }, err => console.error(err));
    }
  }
}
