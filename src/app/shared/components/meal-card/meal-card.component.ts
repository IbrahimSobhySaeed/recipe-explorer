import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Meal } from '../../../core/services/themealdb.service';

@Component({
  selector: 'app-meal-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './meal-card.component.html',
  styleUrl: './meal-card.component.scss'
})
export class MealCardComponent {
  @Input() meal!: Meal;
}

