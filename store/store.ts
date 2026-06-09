import { type Action, configureStore, type ThunkAction } from "@reduxjs/toolkit"

import bookingReducer from "@/store/slices/bookingSlices"

export const store = configureStore({
  reducer: {
    bookingState: bookingReducer,
  },
})

export type AppStore = typeof store
export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export type AppThunk = ThunkAction<void, RootState, unknown, Action>
