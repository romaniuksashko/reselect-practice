import { createSelector } from "@reduxjs/toolkit";

export const selectBooksState = state => state.books;

export const selectBooks = createSelector([selectBooksState], books => books.entities);

export const selectIsLoading = createSelector([selectBooksState], books => books.isLoading);

export const selectError = createSelector([selectBooksState], books => books.error);