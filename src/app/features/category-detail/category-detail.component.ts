import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TheMealDbService } from '../../core/services/themealdb.service';
import { TranslationService } from '../../core/services/translation.service';
import { MealCardComponent } from '../../shared/components/meal-card/meal-card.component';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MealCardComponent],
  templateUrl: './category-detail.component.html',
  styleUrl: './category-detail.component.scss'
})
export class CategoryDetailComponent implements OnInit {
  category = '';

  constructor(
    private route: ActivatedRoute,
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.category = params['category'];
      this.themealdbService.filterByCategory(this.category).subscribe();
    });
  }
}

