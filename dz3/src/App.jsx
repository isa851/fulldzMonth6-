import countStore from "./store/store";

function App() {
  const count = countStore((store) => store.count);
  const incrementCount = countStore((s) => s.incrementCount);
  const decrementCount = countStore((s) => s.decrementCount);
  const reset = countStore((s) => s.reset);
  const incrementBy5 = countStore((s) => s.incrementBy5);
  const decrementBy5 = countStore((s) => s.decrementBy5);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={incrementCount}>+</button>
      <button onClick={decrementCount}>-</button>
      <button onClick={reset}>reset</button>
      <button onClick={incrementBy5}>+5</button>
      <button onClick={decrementBy5}>-5</button>
    </>
  );
}

export default App;
