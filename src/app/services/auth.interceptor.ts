import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpHandler, HttpRequest, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const id = this.auth.userId();
    const role = this.auth.role();
    if (id != null && role != null) {
      req = req.clone({ setHeaders: { 'X-User-Id': String(id), 'X-User-Role': role } });
    }
    return next.handle(req);
  }
}
