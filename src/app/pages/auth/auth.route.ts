import {Routes} from '@angular/router';
import {SignInComponent} from './version3/sign-in/sign-in.component';
import {guestGuard} from '@core/guards/guest.guard';

export const AUTH_ROUTES: Routes = [
    {
        path: 'login',
        component: SignInComponent,
        canActivate: [guestGuard],
        data: {title: 'Login'}
    }
];
