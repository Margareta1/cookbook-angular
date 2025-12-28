import {Component, OnInit, signal, inject} from '@angular/core';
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

  async ngOnInit() {
    this.recipes.set(await this.recipeService.fetchAll());
  }
}
