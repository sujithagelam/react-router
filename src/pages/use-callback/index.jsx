import Counter from "./counter";
import { useCallback, useState } from "react";
function Usecallback() {
  const [countOne, setCountOne] = useState(0);
  const [countTwo, setCountTwo] = useState(0);
  const memoriseSetOne = useCallback(
    () => setCountOne(countOne + 1),
    [countOne],
  );
  const memoriseSetTwo = useCallback(
    () => setCountTwo(countTwo + 1),
    [countTwo],
  );

  return (
    <div>
      <h1>use callback</h1>
      <Counter countValue={countOne} onClick={memoriseSetOne} />
      <Counter countValue={countTwo} onClick={memoriseSetTwo} />
    </div>
  );
}
export default Usecallback;
