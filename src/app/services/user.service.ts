import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Role, User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly base = environment.userApi;

  constructor(private http: HttpClient) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.base);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.base}/${id}`);
  }

  getByRole(role: Role): Observable<User[]> {
    return this.http.get<User[]>(`${this.base}/role/${role}`);
  }

  // Requirement 1: dropdown source — assignees only
  getAssignees(): Observable<User[]> {
    return this.getByRole('ASSIGNEE');
  }
}

