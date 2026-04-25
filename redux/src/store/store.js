import {configureStore} from '@reduxjs/toolkit';
import counterReducer from '../slices/CounterSlice';
import themeReducer from '../slices/themeSlice';
export const store=configureStore({
    reducer:{
        counter:counterReducer,
        theme:themeReducer
    }
})