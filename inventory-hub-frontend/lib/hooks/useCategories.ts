'use client';

import { useState, useCallback } from 'react';
import api from '@/lib/api';
import { Category } from '@/types';

/** Loads the category list. The create, update and delete calls reload the list after they succeed. */
export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get<Category[]>('/categories');
      setCategories(res.data || []);
      return res.data;
    } catch (err) {
      console.error('加载分类失败:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createCategory = useCallback(
    async (payload: { name: string }) => {
      try {
        const res = await api.post<Category>('/categories', payload);
        await loadCategories();
        return res.data;
      } catch (err) {
        console.error('创建分类失败:', err);
        throw err;
      }
    },
    [loadCategories],
  );

  const updateCategory = useCallback(
    async (id: number, payload: { name: string }) => {
      try {
        const res = await api.put<Category>(`/categories/${id}`, payload);
        await loadCategories();
        return res.data;
      } catch (err) {
        console.error('更新分类失败:', err);
        throw err;
      }
    },
    [loadCategories],
  );

  const deleteCategory = useCallback(
    async (id: number) => {
      try {
        const res = await api.delete(`/categories/${id}`);
        await loadCategories();
        return res.data;
      } catch (err) {
        console.error('删除分类失败:', err);
        throw err;
      }
    },
    [loadCategories],
  );

  return { categories, loading, loadCategories, createCategory, updateCategory, deleteCategory, setCategories };
}
