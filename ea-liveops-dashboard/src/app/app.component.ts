import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './core/services/auth.service';
import { NotificationService } from './core/services/notification.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'EA LiveOps Dashboard';
  sidenavOpen = true;
  currentRoute = '';
  currentUser = { displayName: '', role: '' };

  navItems: NavItem[] = [
    { label: 'Player Analytics', icon: 'analytics', route: '/analytics' },
    { label: 'Live Events', icon: 'event', route: '/events' },
    { label: 'Economy Monitor', icon: 'account_balance', route: '/economy' },
    { label: 'Deployments', icon: 'rocket_launch', route: '/deployments' },
    { label: 'QA Automation', icon: 'bug_report', route: '/qa' },
    { label: 'Settings', icon: 'settings', route: '/settings' }
  ];

  constructor(
    private router: Router,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.authService.login({ email: 'admin@ea.com', password: 'password123' }).subscribe();

    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.currentUser = { displayName: user.displayName, role: user.role };
      }
    });

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        this.currentRoute = event.urlAfterRedirects;
      });
  }

  toggleSidenav(): void {
    this.sidenavOpen = !this.sidenavOpen;
  }

  logout(): void {
    this.authService.logout();
    this.notificationService.info('Logged out successfully');
  }

  isActive(route: string): boolean {
    return this.currentRoute.startsWith(route);
  }
}
