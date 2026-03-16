import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  //Redirecting
  private router = inject(Router);

  //Query Parameters
  goToProfile() {
    //Redirecting mannually like on Button click wiht Query Parameters
    this.router.navigate(['profile'], {
      // Query Parameters
      queryParams: {
        name: 'Aaditi Patil',
        email: 'aaditi@gmail.com',
      },
    });
  }

  //Route Parameters
  goToAbout() {
    //Redirecting mannually like on Button click wiht Route Parameters
    this.router.navigate(['about', 'Sagar', 'Patil']);
  }
}
