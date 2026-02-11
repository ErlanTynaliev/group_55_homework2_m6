import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./usersStore";

export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});
