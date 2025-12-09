import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DragonballApiService } from '../../services/dragon-ball-api.service';

@Component({
  selector: 'app-dragonball-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dragonball-detail.component.html',
  styleUrls: ['./dragonball-detail.component.scss']
})
export class DragonballDetailComponent {

  character: any = null;

  constructor(
    private route: ActivatedRoute,
    private api: DragonballApiService,
    private router: Router // <--- agregado
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    
    this.api.getCharacters().subscribe(data => {

      let list = Array.isArray(data) ? data :
                 data.items ? data.items :
                 data.results ? data.results : [];

      this.character = list.find((x: any) => String(x.id) === String(id));
      
      console.log("Detalle Dragon:", this.character);
    });
  }

  goBack() {
    this.router.navigate(['/dragonball']);
  }
}
