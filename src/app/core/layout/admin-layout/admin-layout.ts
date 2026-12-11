import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Toolbar } from '../../../shared/components/toolbar/toolbar';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Toolbar],
  selector: 'app-admin-layout',
  styleUrl: './admin-layout.css',
  templateUrl: './admin-layout.html',
})
export class AdminLayout {}