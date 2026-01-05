//----------------------------------------------------------------------------React------------------------------------------------------------------------
//1)-------------------------------------------What is React?---------------------------------------------
//React is javascript library for building UI(user interface) using reusable components.it uses JSX and efficiently updates the UI through the virtual DOM,
//with data handled using props and state.
//--->React is a library because it gives us reusable UI tools,but we control the application flow
//________________________________________________________________________________________________________________________________________________________
//2)----------------------------------------React folder structure----------------------------------------
//in a React project ,index.html is the single HTML file which contains a root element
//the src folder contains the react code
//main.jsx is the entry point that renders the app component into the root element.
//app.jsx is the main component that controls the UI
//node-modules contains dependencies 
//package.json manage script and packages
//________________________________________________________________________________________________________________________________________________________
//3)----------------------------------------------Component-----------------------------------------------
//component are reusable building block of a React application.they are javascript functions that return jsx and help to split the UI into small managable-
//parts
//in React ,everything we see on the screen is built using components .like text,buttons,headers,footers... each of these created by a component.
//eg-->
// function Button(){
//     return <button>click me</button>
// }
//________________________________________________________________________________________________________________________________________________________
//-4)----------------------------------------------React Babel--------------------------------------------------
// Babel is a javascript compiler used in React to convert jsx into browser-compatible javascript.
// --->we write jsx like this--><h1>hello</h1>
//                      but the browser only understand js,so Babel converts this into-->
//                                                                                    React.createElement("h1",null,"hello");
//_________________________________________________________________________________________________________________________________________________________
//5)-----------------------------------------------React Fibre--------------------------------------------------
//React Fibre is the internal engine of React that improves performance and ensures smooth UI updates by breaking rendering work into smaller units
//_________________________________________________________________________________________________________________________________________________________
//-------------------------------------------------What is JSX?-------------------------------------------------
//JSX stands for JavaScript XML . it allows us to write HTML-like code inside javascript.
//JSX is used in React to describe what the UI should look like.
//JSX is converted to javascript by Babel
//_________________________________________________________________________________________________________________________________________________________
//6)----------------------------------------------Functional components-----------------------------------------
//functional components are js functions that returns jsx and are used to build UI in react.
//eg) function App(){
//     return <h1>Hello world</h1>
// }
//                                   here-->App=functional component
//                                          return JSX
//                                        jsx=UI on the screen
//_________________________________________________________________________________________________________________________________________________________
//7)-----------------------------------------------Class components-----------------------------------------------
//class components are older way of writting React components using classes . they use a render method to return jsx ,but today functional components are-
//preffered
//eg) class App extends React.Component{
//        render(){
//           return <h1>Hello world</h1>
//       }
//    }
//_________________________________________________________________________________________________________________________________________________________
//8)-----------------------------------Diff btw Class component and Functional Component--------------------------
//class component are written using classes and use a render method to return jsx,but functional components are simplejs functions that return jsx .
//functional components are preffered today bcs they are simnpler and support hooks.
//_________________________________________________________________________________________________________________________________________________________
//9)---------------------------------------------------Virtual DOM------------------------------------------------
//The Virtual DOM is a lightweight copy of the real DOM that React uses to update the UI efficiently by changing only the required parts
//--eg) if i change only a text on the screen ,React updates only that text instead of re-rendering the entire page.
//________________________________________________________________________________________________________________________________________________________
//10)--------------------------------------------------React Element----------------------------------------------
//A React element is a plain object that describes what should be rendered on the UI
//--eg) <h1>hello world</h1>
//________________________________________________________________________________________________________________________________________________________
//-----------------------------------------------------React component--------------------------------------------
//A React component is a function or class that returns React elements.
//--eg) function App(){
//         return <h>hello</h>
//      }
//                               here:  App-->React Component
//                                      <h1></h1> -->React element
//________________________________________________________________________________________________________________________________________________________
//------------------------------------------------------Hooks-----------------------------------------------------




//________________________________________________________________________________________________________________________________________________________
//-----------------------------------------------------useState---------------------------------------------------
// The useState hook allows us to add stateful behavior to functional components by defining a state variable and its associated setter function. It -
// returns an array containing the current state value and a function to update that state.
//
//--eg--->
// import {useState} from 'react'

// function App() {
//     const [count,setCount]=useState(0)
//     const addCount=()=>{
//         setCount(count+1)
//         console.log(count);
       
//     }
//   return (
//     <div className="App">
//         <button onClick={addCount}>add</button>
//         <h1>counter: {count}</h1>
     
//     </div>
//   )
// }

// export default App
//_________________________________________________________________________________________________________________________________________________________
//-------------------------------------------------------Props----------------------------------------------------
//props are used to pass data from parent components to child components in React. props are read-only and help make component reusable.
//-->
//-----step1>create child component --->User.jsx
//
// function User(props) {
//   return (
//     <div>
//       <p>Name: {props.name}</p>
//       <p>Age: {props.age}</p>
//     </div>
//   );
// }
// export default User;
//
//-----step2-->create parent component--->App.jsx
//
// import User from "./User";
//
// function App() {
//   return <User name="Fasil" age={21} />;
// }
// export default App;
//                                               ------->parent sends data and child receives and display it
//                                               ------->child cant modify props
//__________________________________________________________________________________________________________________________________________________________
//-----------------------------------------------------state--------------------------------------------------------
//state is used to store and manage data inside a component. it can change over time and when state changes ,React updates the UI automatically.
//---->state is a variable inside a component .when its value changes ,React automatically updates the screen
//__________________________________________________________________________________________________________________________________________________________
//--------------------------------------------------state vs props--------------------------------------------------
//state is used to manage data inside a component and it can change.
//props are used to pass data from parent to child component and they are read-only
//__________________________________________________________________________________________________________________________________________________________
//------------------------------------------------condtional rendering----------------------------------------------
//conditional rendering is used to render different UI elements based on a condition . in React ,we use if-else,ternary-operator , or logical && for -
//conditional rendering
//--eg-->
// import {useState} from "react";
//
// function App(){
//     const[show,setShow]=useState(false)
//     return(
//         <div>
//             <button onClick={()=>setShow(!show)}>click</button>
//             {show &&<h1>hello world</h1>}
//         </div>
//     )
// }
// export default App;
//__________________________________________________________________________________________________________________________________________________________
//---------------------------------------------------List and Keys--------------------------------------------------
//in React , we render lists using the map method . Each item in the list must have a unique key.Key help React to identify which items changed , added or-
//removed, so it can update the UI efficiently.
// function App(){
//     const users=[
//         {id:1,name:"fasil"},
//         {id:2,name:"silu"},
//         {id:3,name:"zaim"}
//     ];
//     return (
//         <div>
//             {users.map((user)=>(
//                 <h2 key={user.id}>{user.name}</h2>
//             ))}
//         </div>
//     )
// }
// export default App;
//__________________________________________________________________________________________________________________________________________________________
//------------------------------------------------Event Handling--------------------------------------
//Event Handling in React is used to handle user interactions like clicks or input changes . we use Event Handlers such as onClick and onChange to execute-
//functions when event occurs.
//--->eg)print a message when a button is clicked
// function App(){
//     function handleClick(){
//         console.log("button clicked");    
//     }
//     return(
//         <div>
//             <button onClick={handleClick}>click me</button>
//         </div>
//     )
// }
// export default App;
//
//-->eg)increase a number when a button is clicked
// import { useState } from "react";
// function App(){
//     const[count,setCount]=useState(0)
//
//     function increase(){
//         setCount(count+1)
//     }
//     retrun(
//         <div>
//             <button onClick={increase}>ADD....</button>
//             <h2>{count}</h2>
//         </div>
//     )
// }
// export default App;
//
//-->eg3)display what the user types in input
// import { useState } from "react";
// function App(){
//   const[text,setText]=useState("")
//
//   function handleChange(e){
//     setText(e.target.value)
//   }
//   return (
//     <div>
//       <input type="text" onChange={handleChange} />
//       <h1>{text}</h1>
//     </div>
//   )
// }
// export default App;
//
//-->eg4)handle form submission and prevent page reload
// function App(){
//   function handleSubmit(e){
//     e.preventDefault();
//     alert("form submitted...")
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="Name"/>
//       <button type="submit">Submit</button>
//     </form>
//   )
// }
// export default App;
//__________________________________________________________________________________________________________________________________________________________
//-----------------------------------------Multiple Ways of Fetching Events----------------------------
//in React ,events can be handled using seperate functions,inline arrow function,or arrow function with parameter. we use onClick for clicks ,onChange-
//for inputs and onSubmit for forms
//______________________________________________________________________________________________________________________________________________________
//------------------------------------------------------useRef-----------------------------------------
//useRef is a React hook used to access DOM elements directly and to store mutable values that do not cause re-renders when they change
//eg-->Focus input using useRef
// import { useRef } from "react";
//
// function App() {
//   const inputRef = useRef(null);
//
//   function focusInput() {
//     inputRef.current.focus();
//   }
//   return (
//     <div>
//       <input type="text" ref={inputRef} />
//       <button onClick={focusInput}>Focus Input</button>
//     </div>
//   );
// }
// export default App;
//__________________________________________________________________________________________________________________________________________________________
//-----------------------------------------display input value using useRef and useState--------------------
// import { useRef,useState } from "react";

// function App(){
//     const inputRef=useRef(null);
//     const[value,setValue]=useState("")

//     function showValue(){
//         setValue(inputRef.current.value)
//         inputRef.current.focus();
//     }
//     return(
//         <div>
//             <input type="text" ref={inputRef}/>
//             <button onClick={showValue}>show value</button>
//             <h1>{value}</h1>
//         </div>
//     )
// }
// export default App;
//____________________________________________________________________________________________________________________________________________________________
//------------------------------------------------------------------useEffect--------------------------------
//useEffect is a React hook used to run code after the component renders ,such as API calls or timers. the dependency array control when the affect runs.
//--->what does it run?
//without dependency it runs after every render,with an empty array it runs once,and with dependency it runs when those value changes . the basic usage of -
//useEffect hook is it helps us to manage side affects in our functional component and keeps our code clean

//1️⃣ Without dependency array
//useEffect(() => {});

//2️⃣ With empty dependency array
//useEffect(() => {}, []);

// 3️⃣ With dependencies
// useEffect(() => {}, [count]);
//------------------
//eg-->
// import { useEffect, useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   // 1️⃣ Runs after EVERY render
//   useEffect(() => {
//     console.log("Runs after every render");
//   });

//   // 2️⃣ Runs ONLY ONCE (on page load)
//   useEffect(() => {
//     console.log("Runs only once");
//   }, []);

//   // 3️⃣ Runs ONLY when count changes
//   useEffect(() => {
//     console.log("Runs when count changes");
//   }, [count]);

//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>
//         Increase
//       </button>
//     </div>
//   );
// }
// export default App;
//-------------
//eg2--->fetch data
// import { useEffect,useState } from "react";
// function App(){
//   const[data,setData]=useState([]);
//
//   useEffect(()=>{
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res=>res.json())
//     .then(data=>setData(data))
//   },[]);
//   return(
//     <ul>
//       {data.map(x=>(
//         <li key={x.id}>{x.name}</li>
//       ))}
//     </ul>
//   );
// }
// export default App;

//__________________________________________________________________________________________________________________________________________________________
//------------------------------------Previous State in useState------------------------------------
//when the new state depends on the old state,we use the previous state to update it.
//eg-->
// import { useState } from "react";

// function App(){
//   const[count,setCount]=useState(0);

//   function increase(){
//     setCount(prevCount=>prevCount +1)
//   }
//   return(
//     <div>
//       <h1>count:{count}</h1>
//       <button onClick={increase}>ADD</button>
//     </div>
//   )
// }
// export default App;
//___________________________________________________________________________________________________________________________________________________________
//----------------------------------------form validation-------------------------------------------
//form validation is the process of checking user input before submitting the form to ensure the data is correct.
//
//eg1--->create a form , if the input is empty ... show an error message.
// import { useState } from "react";
//
// function App(){
//   const [name,setName]=useState("");
//   const[error,setError]=useState("");
//
//   function handleSubmit(e){
//     e.preventDefault();
//     if(name===""){
//       setError("name is required!")
//     }else{
//       setError("");
//       alert("form submitted")
//     }
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter name" value={name} onChange={(e)=>setName(e.target.value)} />
//       {error && <p style={{color:"red"}}>{error}</p>}
//       <button type="submit">submit</button>
//     </form>
//   )
// }
// export default App;
//------------------------------------
//eg2-->password should be at least 6characters
// import {useState} from "react";
//
// function App(){
//   const[password,setPass]=useState("");
//   const[error,setError]=useState("");
//
//   function handleSubmit(e){
//     e.preventDefault();
//     if(password.length<6){
//       setError("password must be atleast 6 characters")
//     }else{
//       setError("")
//       alert("password accepted")
//     }
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter password" value={password} onChange={(e)=>setPass(e.target.value)} />
//       {error && <p style={{color:"red"}}>{error}</p>}
//       <button type="submit">submit</button>
//     </form>
//   )
// }
// export default App;
//---------------------------------------
//eg3-->validate multiple field(name+email)
// import { useState } from "react";
//
// function App(){
//   const[name,setName]=useState("");
//   const[email,setEmail]=useState("");
//   const[error,setError]=useState("");
//
//   function handleSubmit(e){
//     e.preventDefault();
//     if(name==="" || email===""){
//       setError("all fields are required")
//     }else{
//       setError("")
//       alert("form submitted successfully")
//     }
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)} />
//       <input type="email" placeholder="enter your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
//       {error&& <p style={{color:"red"}}>{error}</p>}
//       <button type="submit">submit</button>
//     </form>
//   )
// }
// export default App;
//-----------------------------------------
//eg4-->show error while user is typing
// import {useState} from "react";
//
// function App(){
//   const[name,setName]=useState("");
//   const[error,setError]=useState("")
//
//   function handleChange(e){
//     const value=e.target.value;
//     setName(value);
//     if(value===""){
//       setError("name is required")
//     }else{
//       setError("")
//     }
//   }
//   return(
//     <div>
//       <input type="text" placeholder="enter name" value={name} onChange={handleChange}/>
//       {error&&<p style={{color:"red"}}>{error}</p>}     
//     </div>
//   )
// }
// export default App;
//--------------------------------------------
//eg5--->do not submit form if the validation fails
// import {useState} from "react";
//
// function App(){
//   const[username,setUsername]=useState("")
//
//   function handleSubmit(e){
//     e.preventDefault();
//     if(username===""){
//       alert("username required")
//       return;
//     }
//     alert("submitted successfully")
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter name" value={username} onChange={(e)=>setUsername(e.target.value)} />
//       <button type="submit">submit</button>
//     </form>
//   )
// }
// export default App;
//_________________________________________________________________________________________________________________________________________________________
//------------------------------------CSS styling in React---------------------------------
//React styling means applying css to React components to control their look, such as color,size,and layouts. there are many ways to style components,-
//but the most important ones are external css and condition styling.
//external css is used for normal styling and conditional styling is used to change styles dynamically based on state
//eg1---->external CSS
//---App.css---
// .title{
//     color:red;
//     font-size: 20px;
// }
//---App.jsx---
// import "./App.css";
// function App(){
//   return(
//     <div>
//       <h1 className="title">hello React</h1>
//     </div>
//   )
// }
// export default App;
//
//eg2---->conditional styling
// import { useState } from "react";
//
// function App(){
//   const[active,setActive]=useState(false);
// return(
//   <>
//   <h1 style={{color:active?"red":"green"}}>hello world</h1>
//   <button onClick={()=>setActive(!active)}>toggle</button>
//   </>
// )
// }
// export default App
//________________________________________________________________________________________________________________________________________________________
//-----------------------------------------React Boostrap----------------------------------
//React boostrap is a library that provides Boostrap components as React components,so we can build UI faster without writing CSS from scratch.
//_______________________________________________________________________________________________________________________________________________________
//-------------------------------------------------------------------TASK-1--------------------------------------------------------------------------------
//Task-hooks
//create a React app where there will be a button called "switch Theme", when the button is clicked the backgroud color will change to dark, and if it -
//again clicked the background color will change to white.
// import {useState} from "react";
//
// function App(){
//   const[dark,setDark]=useState(false)
//
//   function switchTheme(){
//     setDark(!dark)
//   }
//   return(
//     <div style={{
//        backgroundColor:dark? "black" : "white",
//       height:"100vh",
//       display:"flex",
//       justifyContent:"center",
//       alignItems:"center",
//     }}>
//       <button onClick={switchTheme}>switch Theme</button>
//     </div>
//   )
// }
// export default App;
//_________________________________________________________________________________________________________________________________________________________
//---------------------------------------------React Strict Mode-----------------------------
//react strict mode is a set of development tools that helps us catch potential problems in the code before they become actual bugs. it runs only in dev-
//lopment and does not affect production.
//_________________________________________________________________________________________________________________________________________________________
//-----------------------------------------React component Composition-----------------------
//component composition in React means building complex UI by combining smaller ,reusable components.instead of writing everything in one component,-
//we split the UI into parent and child components.
//---eg-->create a parent component and use two child components inside it
//---Header.jsx---
// function Header(){
//     return <h1>from Header</h1>
// }
// export default Header;
//
//---Footer.jsx---
// function Footer(){
//     return <h1>from Footer</h1>
// }
// export default Footer;
//
//---App.jsx---
// import Header from "./Header";
// import Footer from "./Footer";
//
// function App(){
//   return(
//     <div>
//       <Header/>
//       <Footer/>
//     </div>
//   )
// }
// export default App;
//_________________________________________________________________________________________________________________________________________________________
//-----------------------------------React Fragment(<> </>)---------------------------
//React fragment is used to group multiple elements without adding an extra <div> to the DOM
//eg--->
// function App(){
//     return (
//         <>
//         <h1>hello</h1>
//         <p>world</p>
//         </>
//     )
// }
// export default App;
//_________________________________________________________________________________________________________________________________________________________
//-------------------------------------------------------------------TASK-2--------------------------------------------------------------------------------
//task-fetch
//?-Create a React App where you fetch quotes from “https://dummyjson.com/quotes” end point using fetch and list the first 10 post in React. - use useEffect-
//to load the data everytime when you reload the webpage,use map method to list the quotes in a h1 tag.For example visit this webste:https://nt5gqo.csb.app/



















//_________________________________________________________________________________________________________________________________________________
//--------------------react practical queston
// make 2 components and in one component give a input field and what return in the input field should display on the child component and make a counter 
// in child component and if it decrement to zero or ten ,the input field should focus

//App.jsx
// import { useState, useRef } from "react";
// import Child from "./Child";

// function App() {
//   const [text, setText] = useState("");
//   const inputRef = useRef(null);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Parent Component</h2>

//       <input
//         ref={inputRef}
//         type="text"
//         placeholder="Type something..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       <Child value={text} inputRef={inputRef} />
//     </div>
//   );
// }

// export default App;

//Child.jsx
// import { useState, useEffect } from "react";

// function Child({ value, inputRef }) {
//   const [count, setCount] = useState(5);

//   useEffect(() => {
//     if (count === 0 || count === 10) {
//       inputRef.current.focus();
//     }
//   }, [count, inputRef]);

//   return (
//     <div style={{ marginTop: "20px" }}>
//       <h3>Child Component</h3>

//       <p>Input Value: {value}</p>

//       <h2>Counter: {count}</h2>

//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//     </div>
//   );
// }

// export default Child;

