import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, NavigationEnd } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  // Inject router using inject()
  private router = inject(Router);

  //Centralized config for navbar tabs
  navItems = [
    { label: 'Home', route: '/', icon: '/img/home.svg' },
    { label: 'Your Team', route: '/team', icon: '/img/profile.svg' },
    { label: 'Leave Applications', route: '/leave-applications', icon: '/img/leave.svg' },
    { label: 'Attendance', route: '/attendance', icon: '/img/attendance.svg' },
    { label: 'Holiday In India', route: '/holidays', icon: '/img/holiday.svg' },
    { label: 'SPOM Nomination', route: '/spom', icon: '/img/star.svg' }
  ];

  // Signal that always holds the current route
  activeRoute = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects)
    ),
    { initialValue: '' }
  );

  //To navigate to the selected route
  navigate(route: string) {
    this.router.navigateByUrl(route);
  }

  //To check the current active route (used for UI highlighting)
  isActive(route: string) {
    return this.activeRoute() === route;
  }
}