import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";
import { MealCardComponent } from "../../shared/components/meal-card/meal-card.component";

@Component({
  selector: "app-area-detail",
  standalone: true,
  imports: [CommonModule, RouterModule, MealCardComponent],
  templateUrl: "./area-detail.component.html",
  styleUrl: "./area-detail.component.scss",
})
export class AreaDetailComponent implements OnInit {
  area = "";

  constructor(
    private route: ActivatedRoute,
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.area = params["area"];
      this.themealdbService.filterByArea(this.area).subscribe();
    });
  }
}
