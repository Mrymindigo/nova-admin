import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RequestStatus } from '../types/Enums/RequestStatus';
import type { NewProduct, Product } from '../types/product';
import { getNextProductId } from '../utils/services/getNextProductId';
import { createProduct, deleteProduct, getProducts } from '../utils/services/productService';

interface ProductsState {
    items: Product[];
    status: RequestStatus;
}

const initialState: ProductsState = {
    items: [],
    status: RequestStatus.Idle,
};

// فقط وقتی هنوز چیزی نگرفته‌ایم درخواست بزن
export const fetchProducts = createAsyncThunk<Product[], void>('products/fetch', () => getProducts(), {
    condition: (_, { getState }) =>
        (getState() as { products: ProductsState }).products.status === RequestStatus.Idle,
});

export const createProductThunk = createAsyncThunk<Product, NewProduct>(
    'products/create',
    (payload) => createProduct(payload),
);

// شناسه محصول حذف‌شده را برمی‌گرداند تا reducer آن را از لیست بردارد
export const deleteProductThunk = createAsyncThunk<number, number>(
    'products/delete',
    async (id) => {
        await deleteProduct(id);
        return id;
    },
);

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = RequestStatus.Loading;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = RequestStatus.Succeeded;
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state) => {
                state.status = RequestStatus.Failed;
            })
            // just add to list don't save on api
            .addCase(createProductThunk.fulfilled, (state, action) => {
                state.items.unshift({ ...action.payload, id: getNextProductId(state.items) });
            })
            .addCase(deleteProductThunk.fulfilled, (state, action) => {
                state.items = state.items.filter((item) => item.id !== action.payload);
            });
    },
});

export default productsSlice.reducer;