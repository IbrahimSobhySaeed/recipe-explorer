import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TheMealDbService, Category } from '../../core/services/themealdb.service';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  constructor(
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    if (this.themealdbService.categories().length === 0) {
      this.themealdbService.loadCategories();
    }
  }
}

