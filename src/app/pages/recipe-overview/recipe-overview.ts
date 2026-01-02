import { Component, signal, inject, effect } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import jsPDF from 'jspdf';
import { Recipe } from '../../model/recipe';
import { RecipeService } from '../../services/recipe.service';
import {LoadingService} from '../../services/loading.service';

@Component({
  selector: 'app-recipe-overview',
  templateUrl: './recipe-overview.html',
  styleUrl: './recipe-overview.scss',
  imports: [RouterLink],
})
export class RecipeOverview {
  private readonly route = inject(ActivatedRoute);
  private readonly recipeService = inject(RecipeService);
  private readonly loadingService = inject(LoadingService);

  recipe = signal<Recipe | null>(null);

  constructor() {
    effect(() => {
      const id = this.route.snapshot.paramMap.get('id');
      if (id) {
        this.loadRecipe(id);
      }
    });
  }

  async loadRecipe(id: string) {
    this.loadingService.show();
    const recipe = await this.recipeService.fetchById(id);
    this.loadingService.hide();
    if (recipe) {
      this.recipe.set(recipe);
    }
  }

  downloadFullRecipePdf(): void {
    this.loadingService.show();
    const recipe = this.recipe();
    if (!recipe) return;

    const pdf = new jsPDF();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const lineHeight = 8;
    const indent = 10;
    let y = 20;

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(20);
    pdf.text(recipe.name, 10, y);
    y += 12;

    pdf.setFontSize(16);
    pdf.text('Times:', 10, y);
    y += 10;

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(14);
    pdf.text(`• Preparation: ${recipe.preparationTime}`, indent, y);
    y += lineHeight;
    pdf.text(`• Cooking: ${recipe.cookingTime}`, indent, y);
    y += lineHeight + 5;

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(16);
    pdf.text('Ingredients:', 10, y);
    y += 10;

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(14);
    recipe.ingredients.forEach(ing => {
      if (y > pageHeight - 20) { pdf.addPage(); y = 20; }
      pdf.text(`• ${ing}`, indent, y);
      y += lineHeight;
    });

    y += 5;

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(16);
    pdf.text('Preparation Steps:', 10, y);
    y += 10;

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(14);
    recipe.steps.forEach((step, i) => {
      if (y > pageHeight - 20) { pdf.addPage(); y = 20; }
      pdf.text(`${i + 1}. ${step}`, indent, y);
      y += lineHeight;
    });

    pdf.save(`${recipe.name}-recipe.pdf`);
    this.loadingService.hide();
  }

  downloadIngredientsPdf(): void {
    this.loadingService.show();
    const recipe = this.recipe();
    if (!recipe) return;

    const pdf = new jsPDF();
    pdf.setFont('courier', 'normal');
    pdf.setFontSize(14);
    pdf.text(recipe.name, 10, 15);

    let y = 30;
    pdf.setFontSize(12);

    recipe.ingredients.forEach(ing => {
      if (y > 280) { pdf.addPage(); y = 20; }
      pdf.text(`• ${ing}`, 10, y);
      y += 7;
    });

    pdf.save(`${recipe.name}-ingredients.pdf`);
    this.loadingService.hide();
  }
}
