import { Component, signal, computed } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Recipe } from '../../model/recipe';

@Component({
  selector: 'app-smart-search',
  standalone: true,
  templateUrl: './smart-search.html',
  styleUrls: ['./smart-search.scss'],
  imports: [ReactiveFormsModule],
})
export class SmartSearch {
  allRecipes = signal<Recipe[]>([
    { id: "1", name: 'Pasta', preparationTime: '10 min', cookingTime: '20 min', ingredients: ['pasta', 'tomato', 'cheese'], steps: ['Boil pasta', 'Add sauce'], public: true },
    { id: "2", name: 'Salad', preparationTime: '5 min', cookingTime: '0 min', ingredients: ['lettuce', 'tomato', 'cucumber'], steps: ['Mix veggies'], public: false },
  ]);

  searchForm = new FormGroup({
    ingredientInput: new FormControl(''),
    showPublic: new FormControl(true),
  });

  ingredientsInput = signal<string[]>([]);

  updateIngredients() {
    const value = this.searchForm.value.ingredientInput || '';
    this.ingredientsInput.set(
      value.split(',').map(i => i.trim().toLowerCase()).filter(i => i)
    );
  }

  filteredRecipes = computed(() => {
    const ingredients = this.ingredientsInput();
    const showPublic = this.searchForm.value.showPublic;

    if (!ingredients.length && showPublic) {
      return this.allRecipes();
    }

    return this.allRecipes().filter(recipe => {
      if (!showPublic && recipe.public) return false;

      return ingredients.every(inputIng =>
        recipe.ingredients.some(recipeIng =>
          recipeIng.toLowerCase().includes(inputIng)
        )
      );
    });
  });
}
