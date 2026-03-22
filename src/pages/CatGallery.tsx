import React, { useEffect, useState } from 'react';

const CatGallery = () => {
  // State to store array of cat objects
  const [cats, setCats] = useState<any[]>([]);

  // Fetch 10 cat images once when component loads
  useEffect(() => {
    fetch('https://api.thecatapi.com/v1/images/search?limit=10')
      .then((res) => res.json())
      .then((data) => setCats(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Cat Gallery</h2>

      {cats.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cats.map((cat) => (
            <img
              key={cat.id}
              src={cat.url}
              alt="Cat"
              className="rounded-xl shadow-lg w-full h-64 object-cover"
            />
          ))}
        </div>
      ) : (
        <p>Loading cats...</p>
      )}
    </div>
  );
};

export default CatGallery;