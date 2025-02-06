import { createStore, applyMiddleware } from "redux";
import logger from "redux-logger";
const initialState = {
  count: 1,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "INCREMENT_THREE":
      return { count: state.count + action.payload };
    default:
      return state;
  }
};
const store = createStore(reducer, applyMiddleware(logger));

export default store;
