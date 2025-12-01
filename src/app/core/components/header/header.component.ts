import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TranslationService } from "../../services/translation.service";

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./header.component.html",
  styleUrl: "./header.component.scss",
})
export class HeaderComponent {
  constructor(public translationService: TranslationService) {}

  switchLanguage(lang: "en" | "ar"): void {
    this.translationService.setLanguage(lang);
    localStorage.setItem("language", lang);
  }
}
