import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TheMealDbService } from '../../core/services/themealdb.service';
import { TranslationService } from '../../core/services/translation.service';
import { MealCardComponent } from '../../shared/components/meal-card/meal-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, MealCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit {
  searchMode: 'name' | 'letter' = 'name';
  searchTerm = '';
  selectedLetter = '';
  hasSearched = false;
  letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  constructor(
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.themealdbService.clearMeals();
  }

  searchByName(): void {
    if (this.searchTerm.trim()) {
      this.hasSearched = true;
      this.themealdbService.searchMealByName(this.searchTerm).subscribe();
    }
  }

  searchByLetter(letter: string): void {
    this.selectedLetter = letter;
    this.hasSearched = true;
    this.themealdbService.searchMealByLetter(letter).subscribe();
  }
}

