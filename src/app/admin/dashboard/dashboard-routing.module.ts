import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MainDashboardComponent } from './main-dashboard/main-dashboard.component';
import { MenuComponent } from './menu/menu.component';
const routes: Routes = [
  {
    path: 'admindashboard',
    component: MainDashboardComponent,
  },
  {
    path: 'menu',
    component: MenuComponent,
  },

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
