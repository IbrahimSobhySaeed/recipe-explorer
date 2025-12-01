import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";

@Component({
  selector: "app-meal-detail",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./meal-detail.component.html",
  styleUrl: "./meal-detail.component.scss",
})
export class MealDetailComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = params["id"];
      this.themealdbService.getMealById(id).subscribe();
    });
  }

  getIngredients(meal: any): Array<{ ingredient: string; measure: string }> {
    return this.themealdbService.getMealIngredients(meal);
  }

  formatInstructions(instructions: string): string {
    return instructions
      .split("\n")
      .filter((line) => line.trim())
      .join("<br>");
  }
}
