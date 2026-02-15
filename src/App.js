import Header from "./Components/Header";
import Gallery from "./Components/Gallery";

import dog1 from "./assets/Images/dog1.jpg";
import dog2 from "./assets/Images/dog2.webp";
import dog3 from "./assets/Images/dog3.webp";
import dog4 from "./assets/Images/dog4.webp";
import dog5 from "./assets/Images/dog5.jpg";
import dog6 from "./assets/Images/dog6.jpg";
import dog7 from "./assets/Images/dog7.webp";
import dog8 from "./assets/Images/dog8.jpeg";

const dogs = [
  { id: 1, name: "The Innocent Look", src: dog1 },
  { id: 2, name: "Dog's Love", src: dog2 },
  { id: 3, name: "Big Eyed Buggy", src: dog3 },
  { id: 4, name: "The Saint Doggo", src: dog4 },
  { id: 5, name: "Big Nose Buggy", src: dog5 },
  { id: 6, name: "The Wonder Look", src: dog6 },
  { id: 7, name: "The Pets Doggo", src: dog7 },
  { id: 8, name: "Jukie's Rabbit Head", src: dog8 }
];

function App() {
  return (
    <div className="App" style={{paddingLeft:"110px",paddingRight:"110px"}}>
      <Header />
      <div className="container" style={{ display: "flex",flexWrap:"wrap",marginTop:"20px"}}>
        {dogs.map(dog => (
          <Gallery key={dog.id} dogname={dog.name} image={dog.src} />
        ))}
      </div>
    </div>
  );
}

export default App;
