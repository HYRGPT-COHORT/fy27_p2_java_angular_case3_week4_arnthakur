import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateIssueRequest, Issue, Status } from '../models/issue';
import { environment } from 'src/environments/environment';
@Injectable({ providedIn: 'root' })
export class IssueService {
  private readonly base = environment.issueApi;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Issue[]> {
    return this.http.get<Issue[]>(this.base);
  }

  getByAssignee(assigneeId: number): Observable<Issue[]> {
    return this.http.get<Issue[]>(`${this.base}?assignee=${assigneeId}`);
  }

  updateStatus(id: number, status: Status) {
  return this.http.patch(`${this.base}/issues/${id}`, { status });
}

  getById(id: number): Observable<Issue> {
    return this.http.get<Issue>(`${this.base}/${id}`);
  }

  create(body: CreateIssueRequest): Observable<Issue> {
    return this.http.post<Issue>(this.base, body);
  }

  update(id: number, body: CreateIssueRequest): Observable<Issue> {
    return this.http.put<Issue>(`${this.base}/${id}`, body);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
