const initialState: any[] = [];

type Action = {
  type: string;
  payload: any;
};

export const reducerCart = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const exist = state.find((item: any) => item.id === product.id);
      if (exist) {
        return state.map((item: any) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      } else {
        return [...state, { ...product }];
      }
    }

    case "DELETE_FROM_CART":
      return state.filter((item: any) => item.id !== action.payload);

    case "UPDATE_CART": {
      const { id, quantity } = action.payload;
      return state.map((item: any) =>
        item.id === id ? { ...item, quantity } : item
      );
    }

    default:
      return state;
  }
};
