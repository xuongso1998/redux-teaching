import { useDispatch, useSelector } from "react-redux";
import "./App.css";

function App() {
  const state = useSelector((state) => state.count);
  const dispatch = useDispatch();
  return (
    <div>
      <p>Count: {state}</p>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>
      <button onClick={() => dispatch({ type: "INCREMENT_THREE", payload: 3 })}>
        +3
      </button>
    </div>
  );
}
// const mapStateToProps = (state) => {
//   return { count: state.count };
// };

// const mapDispatchToProps = (dispatch) => {
//   return {
//     increment: () => dispatch({ type: "INCREMENT" }),
//     decrement: () => dispatch({ type: "DECREMENT" }),
//   };
// };
export default App;
