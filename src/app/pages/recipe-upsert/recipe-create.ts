import { Component, signal, inject } from '@angular/core';
import { FormGroup, FormControl, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Recipe } from '../../model/recipe';
import { RecipeService } from '../../services/recipe.service';
import {RouterLink} from '@angular/router';
import {AlertService} from '../../services/alert.service';
import {LoadingService} from '../../services/loading.service';

@Component({
  selector: 'app-recipe-create',
  templateUrl: './recipe-create.html',
  styleUrls: ['./recipe-create.scss'],
  imports: [ReactiveFormsModule, RouterLink]
})
export class RecipeCreate {
  private readonly recipeService = inject(RecipeService);
  private readonly alertService = inject(AlertService);
  private readonly loadingService = inject(LoadingService);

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
      this.loadingService.show();
      await this.recipeService.save(recipe);
      this.loadingService.hide();
      this.formError.set('');
      this.alertService.success("Recipe created successfully.");
      this.recipeForm.reset();
      this.ingredients().clear();
      this.steps().clear();
    } catch (error) {
      this.alertService.error("Error creating recipe.");
      this.formError.set('Error saving recipe. Please try again.');
    }
  }
}
