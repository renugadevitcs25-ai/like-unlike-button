import React, {useState} from 'react';
import './one.css';

function One() {
  const [count, setCount]=useState(0)
   const [subscribed, setSubscribed]=useState(false);
  return (
     <div className="four"><br></br><button className="two" onClick={()=>setCount(count+1)}>
      LIKE
    </button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
     <button className="three" onClick={()=>setCount(count-1)}>
      UNLIKE
    </button>
    <p>Number of likes:{count}</p><br></br>
    <button onClick={() =>setSubscribed(!subscribed)}>
        {subscribed ? 'UNSUBSCRIBE' : 'SUBSCRIBE'}
      </button><br></br>&nbsp;<br></br>
</div>
  );
}

export default One