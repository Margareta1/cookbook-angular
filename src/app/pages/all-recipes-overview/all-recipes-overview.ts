import {Component, OnInit, signal, inject, effect} from '@angular/core';
import {Recipe} from '../../model/recipe';
import {RouterLink} from '@angular/router';
import {RecipeService} from '../../services/recipe.service';

@Component({
  selector: 'app-all-recipes-overview',
  imports: [
    RouterLink
  ],
  templateUrl: './all-recipes-overview.html',
  styleUrl: './all-recipes-overview.scss',
})
export class AllRecipesOverview implements OnInit {
  private readonly recipeService = inject(RecipeService);
  showPrivateOnly = signal(false);
  recipes = signal<Recipe[]>([]);

  constructor() {
    effect(async () => {
      const showPrivate = this.showPrivateOnly();
      const allRecipes = await this.recipeService.fetchAll();

      this.recipes.set(
        showPrivate
          ? allRecipes.filter(recipe => !recipe.public)
          : allRecipes
      );
    });
  }

  async ngOnInit() {
    this.recipes.set(await this.recipeService.fetchAll());
  }
}
