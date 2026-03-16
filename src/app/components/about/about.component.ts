import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  private route = inject(ActivatedRoute)
  name = signal('')
  lastname = signal('')
  ngOnInit(){
    //Route params values
    this.route.params.subscribe((params)=>{
      console.log(params)
      this.name.set(params['name'])
      this.lastname.set(params['lastname'])
    })
  }
}
