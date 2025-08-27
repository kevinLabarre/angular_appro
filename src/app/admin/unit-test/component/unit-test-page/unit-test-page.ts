import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../../public/services/auth/auth-service';
import { UnitTest } from '../../service/unit-test/unit-test';

interface IUser {
  username: string,
  password: string,
  id: number
}

@Component({
  selector: 'app-unit-test-page',
  imports: [],
  templateUrl: './unit-test-page.html',
  styleUrl: './unit-test-page.css'
})
export class UnitTestPage implements OnInit {

  private http = inject(HttpClient);
  private service = inject(UnitTest); //(UnitTest est un service)

  users: any = [];

  usersObservable$: Observable<IUser[]> = this.service.user$

  ngOnInit() {
    this.http.get('http://localhost:3000/users')
      .subscribe(users => {
        this.users = users;
      });

    this.service.getUsers().subscribe()

  }
}
