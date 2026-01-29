import { Component, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  activeRoute = signal<string>('');

  navItems = [
    { label: 'Home', route: '/', icon: '/img/home.svg' },
    { label: 'Your Team', route: '/team', icon: '/img/profile.svg' },
    { label: 'Leave Applications', route: '/leave-applications', icon: '/img/leave.svg' },
    { label: 'Attendance', route: '/attendance', icon: '/img/attendance.svg' },
    { label: 'Holiday In India', route: '/holidays', icon: '/img/holiday.svg' },
    { label: 'SPOM Nomination', route: '/spom', icon: '/img/star.svg' }
  ];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: NavigationEnd) => {
        this.activeRoute.set(e.urlAfterRedirects);
      });
  }

  navigate(route: string) {
    this.router.navigateByUrl(route);
  }

  isActive(route: string) {
    return this.activeRoute() === route;
  }
}
