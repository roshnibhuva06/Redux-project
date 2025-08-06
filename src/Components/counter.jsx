import {useSelector,useDispatch} from 'react-redux'
import { increment, decrement } from '../features/counterSlice';

const counter = () => {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
  return (
    <div className='flex flex-col items-center justify-center'>
        <h1>Redux counter</h1>
        <h2>{count}</h2>

        <button onClick={() =>dispatch(increment())}>+1</button>
          <button onClick={() =>dispatch(decrement())}>-1</button>
      
    </div>
  );
}

export default counter
