import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { RouterLinkActive, RouterLink } from "@angular/router";

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  private userService = inject(UserService)
  userData:any = signal("")
  ngOnInit(){
    this.userData.set(this.userService.userList())
  }
}
