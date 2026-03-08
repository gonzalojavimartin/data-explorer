import {Component} from '@angular/core';
import {Router, RouterLink, ActivatedRoute} from '@angular/router';
import {credits, currentYear} from '@/app/constants';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '@core/services/auth.service';
import {finalize} from 'rxjs/operators';
import {HttpErrorResponse} from '@angular/common/http';
import {CommonModule} from '@angular/common';

@Component({
    selector: 'app-sign-in',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './sign-in.component.html',
})
export class SignInComponent {
    currentYear = currentYear;
    credits = credits;
    isSubmitting = false;
    errorMessage = '';
    readonly form;

    constructor(
        private readonly fb: FormBuilder,
        private readonly authService: AuthService,
        private readonly router: Router,
        private readonly route: ActivatedRoute,
    ) {
        this.form = this.fb.nonNullable.group({
            username: ['', [Validators.required]],
            password: ['', [Validators.required]],
            rememberMe: [true],
        });
    }

    submit(): void {
        if (this.form.invalid || this.isSubmitting) {
            this.form.markAllAsTouched();
            return;
        }

        this.errorMessage = '';
        this.isSubmitting = true;

        const {username, password} = this.form.getRawValue();

        this.authService.login({username, password})
            .pipe(finalize(() => {
                this.isSubmitting = false;
            }))
            .subscribe({
                next: () => {
                    const redirect = this.route.snapshot.queryParamMap.get('redirect') || '/dashboard';
                    void this.router.navigateByUrl(redirect);
                },
                error: (error: unknown) => {
                    if (error instanceof HttpErrorResponse && error.status === 401) {
                        this.errorMessage = 'Credenciales invalidas.';
                        return;
                    }

                    this.errorMessage = 'No se pudo iniciar sesion. Intenta nuevamente.';
                },
            });
    }
}
