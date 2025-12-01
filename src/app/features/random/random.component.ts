import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";
import { MealCardComponent } from "../../shared/components/meal-card/meal-card.component";

@Component({
  selector: "app-random",
  standalone: true,
  imports: [CommonModule, MealCardComponent],
  templateUrl: "./random.component.html",
  styleUrl: "./random.component.scss",
})
export class RandomComponent implements OnInit {
  constructor(
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.getRandomMeal();
  }

  getRandomMeal(): void {
    this.themealdbService.getRandomMeal().subscribe();
  }
}
