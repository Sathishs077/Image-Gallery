
import React from "react";
import ImageCard from "./components/Imagecard";
import "./app.css";

// imgsimport
import one from "./assets/images/one.webp";
import two from "./assets/images/two.webp";
import three from "./assets/images/three.webp";
import four from "./assets/images/four.webp";
import five from "./assets/images/five.webp";
import six from "./assets/images/six.webp";

function App() {

  const images = [
    {
      id: 1,
      image: one,
      title: "Mountain View",
      description: "Beautiful mountain landscape with blue sky."
    },
    {
      id: 2,
      image: two,
      title: "Cute Kitten",
      description: "A small and adorable kitten."
    },
    {
      id: 3,
      image: three,
      title: "Beach Sunset",
      description: "Relaxing sunset at the beach."
    },
    {
      id: 4,
      image: four,
      title: "City Skyline",
      description: "Modern city buildings at night."
    },
    {
      id: 5,
      image: five,
      title: "Pink Flower",
      description: "A beautiful flower in nature."
    },
    {
      id: 6,
      image: six,
      title: "Forest Trail",
      description: "Peaceful path in the forest."
    }
  ];

  return (
    <>
      <div className="header">
        <h1>Image Gallery</h1>
        
      </div>

      <div className="gallery">

        {images.map((item) => (
          <ImageCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}

      </div>

      <div className="total">
        Total Images: {images.length}
      </div>
    </>
  );
}

export default App;
