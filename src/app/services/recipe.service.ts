import {inject, Injectable} from '@angular/core';
import { collection, getDocs, addDoc, query, where, doc, getDoc } from 'firebase/firestore';
import { Recipe } from '../model/recipe';
import { firestore } from '../../firebase.config';
import {AlertService} from './alert.service';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private readonly alertService = inject(AlertService);
  private coll = collection(firestore, 'recipes');

  async fetchAll(): Promise<Recipe[]> {
    try {
      const snapshot = await getDocs(this.coll);
      return snapshot.docs.map(doc => {
        const data = doc.data() as Recipe;
        data.id = doc.id
        return data;
      });
    } catch (error) {
this.alertService.error("Failed to fetch recipe");
throw new Error('Failed to fetch recipes.');
    }
  }

  async save(recipe: Recipe): Promise<string> {
    try {
      const docRef = await addDoc(this.coll, recipe);
      return docRef.id;
    } catch (error) {
      throw new Error('Failed to save recipe.');
    }
  }

  async searchByIngredients(ings: string[]): Promise<Recipe[]> {
    try {
      const q = query(
        this.coll,
        where(
          'ingredients',
          'array-contains-any',
          ings.map(i => i.toLowerCase())
        )
      );
      const snap = await getDocs(q);
      return snap.docs.map(doc => {
        const data = doc.data() as Recipe;
        data.id = doc.id;
        return data;
      });
    } catch (error) {
      this.alertService.error("Failed to search recipes.");
      throw new Error('Failed to search recipes.');
    }
  }

  async fetchById(id: string): Promise<Recipe | null> {
    try {
      const docRef = doc(firestore, 'recipes', id);
      const snap = await getDoc(docRef);

      if (!snap.exists()) return null;

      const data = snap.data() as Recipe;
      data.id = snap.id;
      return data;
    } catch (error) {
      this.alertService.error("Failed to fetch recipe.");
      throw new Error('Failed to fetch recipe.');
    }
  }
}
