import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";

@Component({
  selector: "app-ingredients",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./ingredients.component.html",
  styleUrl: "./ingredients.component.scss",
})
export class IngredientsComponent implements OnInit {
  constructor(
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    if (this.themealdbService.ingredients().length === 0) {
      this.themealdbService.loadIngredients();
    }
  }
}
