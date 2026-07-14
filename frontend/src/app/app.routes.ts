import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
  },

  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'patients',
        loadComponent: () =>
          import('./features/patients/pages/patient-list/patient-list').then((m) => m.PatientList),
      },
      {
        path: 'patients/new',
        loadComponent: () =>
          import('./features/patients/pages/patient-form/patient-form').then((m) => m.PatientForm),
      },
      {
        path: 'patients/:id',
        loadComponent: () =>
          import('./features/patients/pages/patient-detail/patient-detail').then(
            (m) => m.PatientDetail,
          ),
      },
      {
        path: 'patients/:id/edit',
        loadComponent: () =>
          import('./features/patients/pages/patient-form/patient-form').then((m) => m.PatientForm),
      },
    ],
  },

  // Comodín: redirige cualquier ruta desconocida al dashboard
  { path: '**', redirectTo: 'dashboard' },
];
