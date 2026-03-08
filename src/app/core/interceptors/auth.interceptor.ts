import {inject} from '@angular/core';
import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {Router} from '@angular/router';
import {catchError} from 'rxjs/operators';
import {throwError} from 'rxjs';
import {AuthService} from '@core/services/auth.service';
import {apiConfig} from '@/app/config/api.config';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const token = authService.getToken();
    const loginUrl = `${apiConfig.baseUrl}${apiConfig.authLoginPath}`;

    const withAuth = token
        ? req.clone({
            setHeaders: {Authorization: `Bearer ${token}`},
        })
        : req;

    return next(withAuth).pipe(
        catchError((error: unknown) => {
            if (error instanceof HttpErrorResponse && error.status === 401 && req.url !== loginUrl) {
                authService.logout();
                void router.navigate(['/auth/login']);
            }

            return throwError(() => error);
        }),
    );
};
