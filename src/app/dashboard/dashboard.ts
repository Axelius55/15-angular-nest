import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DashboardService } from './data-access/dashboard.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styles: ``,
})
export default class Dashboard {
  dashboardService = inject(DashboardService);
  users = toSignal(this.dashboardService.getUsers());
}
