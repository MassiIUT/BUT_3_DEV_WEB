// src/app/pages/home-pages.component/home-pages.component.ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-pages',
  standalone: true,
  imports: [CommonModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-pages.component.html',
  styleUrl: './home-pages.component.css',
})
export class HomePagesComponent {}
