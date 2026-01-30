import { Component, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  activeRoute = signal<string>('');  //This signal always knows which page the user is on

  //Centralized config for navbar tabs
  navItems = [
    { label: 'Home', route: '/', icon: '/img/home.svg' },
    { label: 'Your Team', route: '/team', icon: '/img/profile.svg' },
    { label: 'Leave Applications', route: '/leave-applications', icon: '/img/leave.svg' },
    { label: 'Attendance', route: '/attendance', icon: '/img/attendance.svg' },
    { label: 'Holiday In India', route: '/holidays', icon: '/img/holiday.svg' },
    { label: 'SPOM Nomination', route: '/spom', icon: '/img/star.svg' }
  ];

  //Listens to router navigation events -> Filters only NavigationEnd -> Extracts the current URL -> Updates the activeRoute signal
  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: NavigationEnd) => {
        this.activeRoute.set(e.urlAfterRedirects);
      });
  }

  //To navigate to the selected route
  navigate(route: string) {
    this.router.navigateByUrl(route);
  }

  //To check the current active route (used in the template to apply active styles)
  isActive(route: string) {
    return this.activeRoute() === route;
  }
}
