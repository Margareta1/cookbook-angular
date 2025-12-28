export interface Recipe {
  id?: string;
  name: string;
  preparationTime: string;
  cookingTime: string;
  ingredients: string[];
  steps: string[];
  public: boolean;
}
