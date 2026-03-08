import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {map, tap} from 'rxjs/operators';
import {apiConfig} from '@/app/config/api.config';

type LoginRequest = {
    username: string;
    password: string;
};

const TOKEN_STORAGE_KEY = 'auth_token';

@Injectable({providedIn: 'root'})
export class AuthService {
    private readonly http = inject(HttpClient);

    login(payload: LoginRequest): Observable<void> {
        const url = `${apiConfig.baseUrl}${apiConfig.authLoginPath}`;
        return this.http.post<unknown>(url, payload).pipe(
            map((response) => this.extractToken(response)),
            tap((token) => this.setToken(token)),
            map(() => void 0),
        );
    }

    logout(): void {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    getToken(): string | null {
        return localStorage.getItem(TOKEN_STORAGE_KEY);
    }

    isAuthenticated(): boolean {
        const token = this.getToken();
        return Boolean(token && token.trim().length > 0);
    }

    private setToken(token: string): void {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }

    private extractToken(response: unknown): string {
        if (!response || typeof response !== 'object') {
            throw new Error('Respuesta de login invalida: no contiene token');
        }

        const data = response as Record<string, unknown>;
        const tokenCandidates = [
            data['accessToken'],
            data['access_token'],
            data['token'],
            this.pickNestedToken(data['data']),
            this.pickNestedToken(data['result']),
        ];

        const token = tokenCandidates.find((item): item is string => typeof item === 'string' && item.length > 0);
        if (!token) {
            throw new Error('Respuesta de login invalida: no contiene token');
        }

        return token;
    }

    private pickNestedToken(value: unknown): string | undefined {
        if (!value || typeof value !== 'object') {
            return undefined;
        }

        const nested = value as Record<string, unknown>;
        const token = nested['accessToken'] ?? nested['access_token'] ?? nested['token'];
        return typeof token === 'string' && token.length > 0 ? token : undefined;
    }
}
