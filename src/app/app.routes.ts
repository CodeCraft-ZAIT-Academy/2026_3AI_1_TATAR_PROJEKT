import { Routes } from '@angular/router';
import { AdminLayout } from './core/layout/admin-layout/admin-layout';
import { UserLayout } from './core/layout/user-layout/user-layout';
import { adminGuard } from './core/auth/admin.guard';
import { authGuard } from './core/auth/auth.guard';
import { LoginPage } from './core/auth/login-page/login-page';
import { AdminDashboard } from './admin/components/admin-dashboard/admin-dashboard';
import { BookingManagement } from './admin/components/booking-management/booking-management';
import { ScreeningManagement } from './admin/components/screening-management/screening-management';
import { MovieCatalogPage } from './movies/components/movie-catalog-page/movie-catalog-page';
import { MovieDetail } from './movies/components/movie-detail/movie-detail';
import { MyBookingsPage } from './booking/components/my-bookings-page/my-bookings-page';
import { SeatMap } from './booking/components/seat-map/seat-map';
import { ScreeningForm } from './screenings/components/screening-form/screening-form';
import { ScreeningList } from './screenings/components/screening-list/screening-list';
import { HomePage } from './home/components/home-page/home-page';
import { NotFound } from './shared/components/not-found/not-found';
export const routes: Routes = [
  { path: '', component: UserLayout, children: [
    { path: '', pathMatch: 'full', component: HomePage, title: 'Domov | Cinema Manager' },
    { path: 'login', component: LoginPage, title: 'Prihlásenie | Cinema Manager' },
    { path: 'movies', component: MovieCatalogPage, title: 'Filmy | Cinema Manager' },
    { path: 'movies/:id', component: MovieDetail, title: 'Detail filmu | Cinema Manager' },
    { path: 'screenings', component: ScreeningList, title: 'Program | Cinema Manager' },
    { path: 'screenings/:id/seats', component: SeatMap, canActivate: [authGuard], title: 'Výber sedadiel | Cinema Manager' },
    { path: 'account/bookings', component: MyBookingsPage, canActivate: [authGuard], title: 'Moje rezervácie | Cinema Manager' },
  ]},
  { path: 'admin', component: AdminLayout, canActivate: [adminGuard], title: 'Administrácia | Cinema Manager', children: [
    { path: '', pathMatch: 'full', component: AdminDashboard, title: 'Prehľad | Cinema Manager' },
    { path: 'screenings/new', component: ScreeningForm, title: 'Nové predstavenie | Cinema Manager' },
    { path: 'screenings/:id/edit', component: ScreeningForm, title: 'Upraviť predstavenie | Cinema Manager' },
    { path: 'screenings', component: ScreeningManagement, title: 'Správa predstavení | Cinema Manager' },
    { path: 'bookings', component: BookingManagement, title: 'Správa rezervácií | Cinema Manager' },
  ]},
  { path: '**', component: NotFound, title: 'Stránka sa nenašla | Cinema Manager' },
];