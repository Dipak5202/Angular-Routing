import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private list = [
      {
        id: 1,
        name: 'Dipak',
        email: 'dipak@gmail.com',
        city: 'Chopda',
      },
      {
        id: 2,
        name: 'Aaditi',
        email: 'Aaditi@gmail.com',
        city: 'Gorgawle',
      },
      {
        id: 3,
        name: 'Sagar',
        email: 'sagar@gmail.com',
        city: 'Vele',
      },
    ];

  userList() {
    return  this.list
  }

  getUserById(id: number) {
    return this.list.find(u => u.id === id);
  }

}
