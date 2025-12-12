//UseEffect()---React Hook
// It Tells React Do Some Code When any of the following will happen:
//  1. Component Re-renders
//  2. Component mounts  ---create component and append to DOM
//  3.  State of value Changes



//we can think use side code within function

// useEffect(function,dependencies)

// function can be callback anoynomus arrow

// 2nd argument is optional , array of dependencies


// 1. useEffect(()={})   //Runs after every re-Render   counter title no dependency Array

// 2. useEffect(()=>{},[]) //Runs only on mount // perform only once  
// 3. useEffect(()=>{},[value]) //Runs on mount + when values changes


// uses:
   // DOM Manipulation
   // Event Listeners
   // real time updates
   // clean up when a component unmount
   // fetching /data from an API


   
//   import { useEffect, useState } from "react";

  //  function MyComponent(){



  /// useEffect for even numbers

  // const [count, setCount] = useState(0);

  // // SIDE EFFECT
  // useEffect(() => {
  //   if (count % 2 === 0) {
  //     alert("Number is EVEN!");
  //   }
  // });

  // return (
  //   <div>
  //     <h1>{count}</h1>
  //     <button onClick={() => setCount(count + 1)}>Add</button>
  //   </div>
  // );




// useEffect for Title Change





   //    const [count,setCount]=useState(0);

   //   // side effect
   //   useEffect(()=>{
   //     document.title=`mini:${count}`;
   //   },[count]);

   
   //    return(<div>
   //       <h1>{count}</h1>
   //       <button onClick={()=>setCount(count+1)}>Add</button>
   //    </div>)



   // Multiple  useEffect

//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("");

//   const [countMsg, setCountMsg] = useState("");
//   const [nameMsg, setNameMsg] = useState("");
//   const [onceMsg, setOnceMsg] = useState("");

//   //Runs when count changes
//   useEffect(() => {
//     setCountMsg(`Count changed! New value: ${count}`);
//   }, [count]);

//   //Runs when name changes
//   useEffect(() => {
//     if (name.trim() === "") {
//       setNameMsg("Name is empty");
//     } else {
//       setNameMsg(`Name updated to: ${name}`);
//     }
//   }, [name]);

//   // Runs only ONCE
//   useEffect(() => {
//     setOnceMsg("Component loaded for the first time!");
//   }, []);

//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>Multiple useEffect with UI Side Effects</h1>

//       <h2>Count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>
//         Increase Count
//       </button>

//       <p style={{ color: "blue" }}>{countMsg}</p>

//       <hr />

//       <input
//         type="text"
//         placeholder="Enter name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         style={{ padding: "5px" }}
//       />

//       <p style={{ color: "green" }}>{nameMsg}</p>

//       <hr />

//       <p style={{ color: "purple" }}>{onceMsg}</p>
//     </div>
//   );
// 




//Cleanup


  // const [seconds, setSeconds] = useState(0);

  // useEffect(() => {
  //   console.log("Timer started");

  //   const timer = setInterval(() => {
  //     setSeconds(s => s + 1);
  //   }, 1000);

  //   return () => {
  //     console.log("Timer stopped");
  //     clearInterval(timer);
  //   };
  // }, []);

  // return <h1>{seconds}</h1>;



//}



   

//    export default MyComponent;