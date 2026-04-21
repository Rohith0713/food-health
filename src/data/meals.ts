export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  tags: string[];
}

export const meals: Meal[] = [
  { id: '1', name: 'Greek Yogurt & Honey', calories: 250, protein: 18, carbs: 25, fats: 8, type: 'breakfast', tags: ['High Protein', 'Fast'] },
  { id: '2', name: 'Avocado Toast w/ Egg', calories: 450, protein: 15, carbs: 35, fats: 25, type: 'breakfast', tags: ['Healthy Fats'] },
  { id: '3', name: 'Quinoa Power Bowl', calories: 550, protein: 22, carbs: 65, fats: 18, type: 'lunch', tags: ['Stable Energy', 'Vegan Choice'] },
  { id: '4', name: 'Grilled Salmon & Asparagus', calories: 400, protein: 35, carbs: 10, fats: 20, type: 'dinner', tags: ['Low Carb', 'Omega-3'] },
  { id: '5', name: 'Lentil Soup', calories: 300, protein: 14, carbs: 45, fats: 5, type: 'lunch', tags: ['Fiber Rich'] },
  { id: '6', name: 'Almond Butter & Banana', calories: 150, protein: 3, carbs: 22, fats: 7, type: 'snack', tags: ['Natural Sugar'] },
  { id: '7', name: 'Steak & Sweet Potato', calories: 750, protein: 50, carbs: 40, fats: 35, type: 'dinner', tags: ['Muscle Gain'] },
  { id: '8', name: 'Berry Smoothie', calories: 120, protein: 2, carbs: 25, fats: 1, type: 'snack', tags: ['Refreshing'] },
];
