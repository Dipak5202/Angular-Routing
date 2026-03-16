import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { LoginComponent } from './components/login/login.component';
import { ProfileComponent } from './components/profile/profile.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { UsersComponent } from './components/users/users.component';
import { UserDetailsComponent } from './components/user-details/user-details.component';
import { SettingComponent } from './components/setting/setting.component';
import { InfoComponent } from './components/info/info.component';
import { PaymentInfoComponent } from './components/payment-info/payment-info.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';

//1 Define Routes with Component
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
  //Route Params
  {
    path: 'about/:name/:lastname',
    component: AboutComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'profile',
    component: ProfileComponent,
  },
  {
    path: 'users',
    component: UsersComponent,
  },
  {
    path: 'user-details/:id',
    component: UserDetailsComponent,
  },
  {
    path: 'settings',
    // component: SettingComponent,
    //Lazy Loading
    loadComponent: () =>
      import('./components/setting/setting.component').then(
        (c) => c.SettingComponent,
      ),
    children: [
      {
        path: '',
        redirectTo: 'user-profile',
        pathMatch: 'full',
      },
      {
        path: 'info',
        component: InfoComponent,
      },
      {
        path: 'payment',
        //Lazy Loading
        loadComponent: () =>
          import('./components/payment-info/payment-info.component').then(
            (c) => c.PaymentInfoComponent,
          ),
        // component: PaymentInfoComponent,
      },
      {
        path: 'user-profile',
        component: UserProfileComponent,
      },
    ],
  },

  //if wrong path then we can do redirect to Any component
  //   1.redirect to Any component
  //   {
  //     path: '**',
  //     redirectTo: "",
  //   },
  //Or we can use seperate component
  {
    path: '**',
    component: PageNotFoundComponent,
  },
];
