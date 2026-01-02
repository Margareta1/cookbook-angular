import { Component, signal, computed, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../model/recipe';
import {LoadingService} from '../../services/loading.service';

@Component({
  selector: 'app-smart-search',
  templateUrl: './smart-search.html',
  styleUrls: ['./smart-search.scss'],
  imports: [ReactiveFormsModule, RouterLink],
})
export class SmartSearch {
  private readonly recipeService = inject(RecipeService);
  private readonly loadingService = inject(LoadingService);

  searchForm = new FormGroup({
    ingredientInput: new FormControl(''),
    showPublic: new FormControl(false),
  });

  ingredientsInput = signal<string[]>([]);
  allRecipes = signal<Recipe[]>([]);
  showPublic = signal(false);

  constructor() {
    this.loadAllRecipes();

    this.searchForm.controls.showPublic.valueChanges.subscribe(value => {
      this.showPublic.set(!!value);
    });
  }

  async loadAllRecipes() {
    this.loadingService.show();
    const recipes = await this.recipeService.fetchAll();
    this.loadingService.hide();
    this.allRecipes.set(recipes);
  }

  updateIngredients() {
    const value = this.searchForm.value.ingredientInput || '';
    this.ingredientsInput.set(
      value
        .split(',')
        .map(i => i.trim().toLowerCase())
        .filter(Boolean)
    );
  }

  filteredRecipes = computed(() => {
    const ingredients = this.ingredientsInput();
    const showPublic = this.showPublic();
    const recipes = this.allRecipes();

    return recipes.filter(recipe => {
      if (!showPublic && recipe.public) return false;

      if (!ingredients.length) return true;

      return ingredients.every(inputIng =>
        recipe.ingredients.some(recipeIng =>
          recipeIng.toLowerCase().includes(inputIng)
        )
      );
    });
  });
}
