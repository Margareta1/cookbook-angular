import { Component, signal } from '@angular/core';
import { Recipe } from '../../model/recipe';
import jsPDF from 'jspdf';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-recipe-overview',
  standalone: true,
  templateUrl: './recipe-overview.html',
  styleUrl: './recipe-overview.scss',
  imports: [
    RouterLink
  ]
})
export class RecipeOverview {
  recipe = signal<Recipe>({
    id: "1",
    name: "Sarma",
    preparationTime: "30min",
    cookingTime: "3h",
    ingredients: ['kupus', 'meso'],
    steps: ['napuni kupus mesom', 'stavi u lonac i kuhaj']
  } as Recipe);

  downloadFullRecipePdf(): void {
    const recipe = this.recipe();
    if (!recipe.name) return;

    const pdf = new jsPDF();

    const pageHeight = pdf.internal.pageSize.getHeight();
    const lineHeight = 8;
    const indent = 10;
    let y = 20;

    pdf.setFont('courier', 'bold');
    pdf.setFontSize(20);
    pdf.text(recipe.name, 10, y);
    y += 12;

    // Section titles: font-weight 500 → bold, size 16
    pdf.setFont('courier', 'bold');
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

    recipe.ingredients.forEach((ing) => {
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

    recipe.steps.forEach((step, index) => {
      if (y > pageHeight - 20) { pdf.addPage(); y = 20; }
      pdf.text(`${index + 1}. ${step}`, indent, y);
      y += lineHeight;
    });

    pdf.save(`${recipe.name}-recipe.pdf`);
  }

  downloadIngredientsPdf(): void {
    const recipe = this.recipe();
    if (!recipe.name) return;

    const pdf = new jsPDF();

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(14);
    pdf.text(recipe.name, 10, 15);

    pdf.setFontSize(12);
    let y = 30;

    recipe.ingredients.forEach((ing) => {
      if (y > 280) { pdf.addPage(); y = 20; }
      pdf.text(`• ${ing}`, 10, y);
      y += 7;
    });

    pdf.save(`${recipe.name}-ingredients.pdf`);
  }
}
