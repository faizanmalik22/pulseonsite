import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./shared/layout/layout').then((m) => m.Layout),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/home/home').then((m) => m.Home),
            },
            {
                path: 'team',
                loadComponent: () => import('./pages/team/team').then((m) => m.Team),
            },
            {
                path: 'leave-applications',
                loadComponent: () => import('./pages/leave-applications/leave-applications').then((m) => m.LeaveApplications),
            },
            {
                path: 'attendance',
                loadComponent: () => import('./pages/attendance/attendance').then((m) => m.Attendance),
            },
            {
                path: 'holidays',
                loadComponent: () => import('./pages/holidays/holidays').then((m) => m.Holidays),
            },
            {
                path: 'spom',
                loadComponent: () => import('./pages/spom/spom').then((m) => m.Spom),
            },
        ],
    },
];
