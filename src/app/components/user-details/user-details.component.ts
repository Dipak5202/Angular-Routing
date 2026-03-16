import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscriber } from 'rxjs';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css',
})
export class UserDetailsComponent {
  private activeRouter = inject(ActivatedRoute);
  private userService = inject(UserService);
  user = signal<any>("");
  ngOnInit() {
    this.activeRouter.params.subscribe((params) => {
      const id = +params['id']; // This is a string

      const userData = this.userService.getUserById(id)
      if(userData){
        this.user.set(userData)
      }
    });
  }
}
