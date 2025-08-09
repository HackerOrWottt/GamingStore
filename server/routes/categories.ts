import { RequestHandler } from "express";
import { CategoriesResponse } from "@shared/api";
import { categories } from "../data/mockData";

export const getCategories: RequestHandler = (req, res) => {
  try {
    const response: CategoriesResponse = {
      categories
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export const getCategory: RequestHandler = (req, res) => {
  try {
    const { id } = req.params;
    const category = categories.find(c => c.id === id || c.slug === id);
    
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ error: 'Failed to fetch category' });
  }
};
