import { ChangeDetectorRef, Component } from '@angular/core';
import { Product } from '../data';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  product: any ;

constructor(private apiService: ApiService,private cdr:ChangeDetectorRef, private route:ActivatedRoute) {}
ngOnInit(){
  let id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.apiService.getFakeStoreItem(id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    });
  }
}
}