import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TheMealDbService } from "../../core/services/themealdb.service";
import { TranslationService } from "../../core/services/translation.service";

@Component({
  selector: "app-areas",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./areas.component.html",
  styleUrl: "./areas.component.scss",
})
export class AreasComponent implements OnInit {
  constructor(
    public themealdbService: TheMealDbService,
    public translationService: TranslationService
  ) {}

  ngOnInit(): void {
    if (this.themealdbService.areas().length === 0) {
      this.themealdbService.loadAreas();
    }
  }

  getFlagEmoji(area: string): string {
    const flagMap: Record<string, string> = {
      American: "🇺🇸",
      British: "🇬🇧",
      Canadian: "🇨🇦",
      Chinese: "🇨🇳",
      Croatian: "🇭🇷",
      Dutch: "🇳🇱",
      Egyptian: "🇪🇬",
      Filipino: "🇵🇭",
      French: "🇫🇷",
      Greek: "🇬🇷",
      Indian: "🇮🇳",
      Irish: "🇮🇪",
      Italian: "🇮🇹",
      Jamaican: "🇯🇲",
      Japanese: "🇯🇵",
      Kenyan: "🇰🇪",
      Malaysian: "🇲🇾",
      Mexican: "🇲🇽",
      Moroccan: "🇲🇦",
      Polish: "🇵🇱",
      Portuguese: "🇵🇹",
      Russian: "🇷🇺",
      Spanish: "🇪🇸",
      Thai: "🇹🇭",
      Tunisian: "🇹🇳",
      Turkish: "🇹🇷",
      Ukrainian: "🇺🇦",
      Vietnamese: "🇻🇳",
      Unknown: "🌍",
    };
    return flagMap[area] || "🌍";
  }
}
