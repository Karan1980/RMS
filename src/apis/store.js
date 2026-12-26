import { configureStore } from "@reduxjs/toolkit";
import {
  authReducer,
  checkAuthReducer,
  forgotAuthReducer,
  registerAuthReducer,
} from "./authSlice";
import { adminThemeReducer } from "./adminThemeSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

const persistConfig = {
  key: "root",
  storage,
};

const adminThemePersistConfig = {
  key: "adminTheme",
  storage,
};

const persistedReducer = persistReducer(persistConfig, authReducer);
const persistedAdminTheme = persistReducer(adminThemePersistConfig, adminThemeReducer);

const store = configureStore({
  reducer: {
    auth: persistedReducer,
    registerAuth: registerAuthReducer,
    checkStatusAuth: checkAuthReducer,
    forgotAuth: forgotAuthReducer,
    adminTheme: persistedAdminTheme,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
export default store;
