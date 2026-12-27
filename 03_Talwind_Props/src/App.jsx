import Card from "./components/card";

function App() {
  let myObj=
  {
name:"rajesh",
age:20
  }
  let arr=[1,2,3]
  return (
    <>
      <Card name="raju" obj={myObj} skill="Fullstack"/>
      <Card name="Rajesh" skill="Fronted"/>
    </>
  );
}

export default App;
