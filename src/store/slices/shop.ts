import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Shop } from "@/data/products";
import { loadShop } from "@/data/shop";

/** Loads products, stock and settings again. The pages start with those of the last build or refresh. */
export const refreshShop = createAsyncThunk(
  "shop/refresh",
  (version?: string) => loadShop(version),
);

const slice = createSlice({
  name: "shop",
  // Always filled by makeStore.
  initialState: { products: [], categories: [], config: {} } as unknown as Shop,
  reducers: {},
  extraReducers: (builder) =>
    // Without network the last known shop stays.
    builder.addCase(refreshShop.fulfilled, (_, { payload }) => payload),
});

export default slice.reducer;
