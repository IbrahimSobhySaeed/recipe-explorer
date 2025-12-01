import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";
import { MealCardComponent } from "../../shared/components/meal-card/meal-card.component";

@Component({
  selector: "app-ingredient-detail",
  standalone: true,
  imports: [CommonModule, RouterModule, MealCardComponent],
  templateUrl: "./ingredient-detail.component.html",
  styleUrl: "./ingredient-detail.component.scss",
})
export class IngredientDetailComponent implements OnInit {
  ingredient = "";

  constructor(
    private route: ActivatedRoute,
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.ingredient = params["ingredient"];
      this.themealdbService.filterByIngredient(this.ingredient).subscribe();
    });
  }
}
