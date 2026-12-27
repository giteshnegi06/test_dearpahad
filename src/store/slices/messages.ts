import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/** Short message at the edge of the screen. */
export type Message = {
  id: number;
  title: string;
  text?: string;
  link?: string;
  isError?: boolean;
};

const slice = createSlice({
  name: "messages",
  initialState: { nextId: 1, list: [] as Message[] },
  reducers: {
    messageShown(state, { payload }: PayloadAction<Omit<Message, "id">>) {
      // More than three would cover the page.
      state.list = [
        ...state.list.filter(({ title }) => title !== payload.title),
        { ...payload, id: state.nextId++ },
      ].slice(-3);
    },
    messageClosed(state, { payload }: PayloadAction<number>) {
      state.list = state.list.filter(({ id }) => id !== payload);
    },
  },
});

export const { messageShown, messageClosed } = slice.actions;
export default slice.reducer;
