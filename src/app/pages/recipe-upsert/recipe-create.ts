import { Component, signal, inject } from '@angular/core';
import { FormGroup, FormControl, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Recipe } from '../../model/recipe';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-create',
  standalone: true,
  templateUrl: './recipe-create.html',
  styleUrls: ['./recipe-create.scss'],
  imports: [ReactiveFormsModule]
})
export class RecipeCreate {
  private readonly recipeService = inject(RecipeService);

  recipeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    preparationTime: new FormControl(''),
    cookingTime: new FormControl(''),
    public: new FormControl(false),
    ingredients: new FormArray([]),
    steps: new FormArray([]),
  });

  ingredients = signal(this.recipeForm.get('ingredients') as FormArray);
  steps = signal(this.recipeForm.get('steps') as FormArray);

  formError = signal('');

  get ingredientControls(): FormControl[] {
    return this.ingredients().controls as FormControl[];
  }

  get stepControls(): FormControl[] {
    return this.steps().controls as FormControl[];
  }

  addIngredient() {
    this.ingredients().push(new FormControl('', Validators.required));
  }

  removeIngredient(index: number) {
    this.ingredients().removeAt(index);
  }

  addStep() {
    this.steps().push(new FormControl(''));
  }

  removeStep(index: number) {
    this.steps().removeAt(index);
  }

  async submit() {
    console.log('Submit triggered!');
    this.formError.set('');

    if (this.recipeForm.invalid) {
      this.formError.set('Please fill in all required fields.');
      return;
    }

    if (!this.ingredients().length) {
      this.formError.set('Please add at least one ingredient.');
      return;
    }

    const recipe: Omit<Recipe, 'id'> = {
      name: this.recipeForm.value.name!,
      preparationTime: this.recipeForm.value.preparationTime!,
      cookingTime: this.recipeForm.value.cookingTime!,
      public: this.recipeForm.value.public!,
      ingredients: this.ingredients().controls.map(c => c.value),
      steps: this.steps().controls.map(c => c.value),
    };

    try {
      const newId = await this.recipeService.save(recipe);
      this.formError.set('');
      console.log('Recipe saved successfully! ID:', newId);
      alert('Recipe saved successfully!');
      this.recipeForm.reset();
      this.ingredients().clear();
      this.steps().clear();
    } catch (error) {
      console.error('Error saving recipe:', error);
      this.formError.set('Error saving recipe. Please try again.');
    }
  }
}
