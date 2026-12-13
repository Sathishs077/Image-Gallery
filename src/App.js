
import React from "react";
import ImageCard from "./components/Imagecard";
import "./app.css";

function App() {

  const images = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
      title: "Mountain View",
      description: "Beautiful mountain landscape with blue sky."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600",
      title: "Cute Kitten",
      description: "A small and adorable kitten."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
      title: "Beach Sunset",
      description: "Relaxing sunset at the beach."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600",
      title: "City Skyline",
      description: "Modern city buildings at night."
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
      title: "Pink Flower",
      description: "A beautiful flower in nature."
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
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
