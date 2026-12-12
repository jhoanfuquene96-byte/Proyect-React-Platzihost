
import PropertyCard from "./PropertyCard";

function PropertyList() {

  const properties = [
    {
      id: 1,
      name: "Apartamento moderno",
      location: "Santiago, Chile",
      price: "$75",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      calification: "4.5"
    },
    {
      id: 2,
      name: "Casa frente al mar",
      location: "Barú, Colombia",
      price: "$120",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHM__Tzy85Usm1QJTIQaw0LR2BQR-qTbXZM8etdAHraA&s=10",
      calification: "4.8"
    },
    {
      id: 3,
      name: "Loft urbano",
      location: "Ciudad de México, México",
      price: "$90",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
      calification: "4.2"
    },
    {
      id: 4,
      name: "Cabaña acogedora",
      location: "Puerto Varas, Chile",
      price: "$110",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      calification: "4.0"
    },
    {
      id: 5,
      name: "Villa de lujo",
      location: "Miami, Estados Unidos",
      price: "$250",
      image: "https://pic.le-cdn.com/thumbs/520x390/160/1/properties/Property-760bfdc6f359a34f26d23949573eacd6-132850318.jpg",
      calification: "4.9"
    },
  ];

  return (
    <section className="properties-section">

      <div className="section-title">
        <h3>Alojamientos disponibles</h3>
        <p>
          Primeros pasos con React: estructura visual en JSX.
        </p>
      </div>

      <div className="properties-grid">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            name={property.name}
            location={property.location}
            price={property.price}
            image={property.image}
            calification={property.calification}
          />
        ))}

      </div>
    </section>
  );
}

export default PropertyList;
