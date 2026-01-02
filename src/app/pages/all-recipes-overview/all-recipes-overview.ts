import {Component, OnInit, signal, inject, effect} from '@angular/core';
import {Recipe} from '../../model/recipe';
import {RouterLink} from '@angular/router';
import {RecipeService} from '../../services/recipe.service';
import {LoadingService} from '../../services/loading.service';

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
  private readonly loadingService = inject(LoadingService);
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
    this.loadingService.show();
    this.recipes.set(await this.recipeService.fetchAll());
    this.loadingService.hide();
  }
}
