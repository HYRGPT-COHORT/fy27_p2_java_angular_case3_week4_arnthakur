import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateProjectRequest, Project } from '../models/project';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly base = environment.projectApi;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Project[]> {
    return this.http.get<Project[]>(this.base);
  }

  getById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.base}/${id}`);
  }

  getByOwner(ownerId: number): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/owner/${ownerId}`);
  }

  // X-User-Role header added automatically by AuthInterceptor
  create(req: CreateProjectRequest): Observable<Project> {
    return this.http.post<Project>(this.base, req);
  }

  update(id: number, req: CreateProjectRequest): Observable<Project> {
    return this.http.put<Project>(`${this.base}/${id}`, req);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}

