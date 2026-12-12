function PropertyCard(props) {
  return (
    <article className="property-card">

      <img
        src={props.image}
        alt={props.name}
      />

      <div className="property-card-content">
        <h4>{props.name}</h4>
        <p>{props.location}</p>
        <p>Calificación: {props.calification}</p>
        <strong>{props.price} / noche</strong>
      </div>

    </article>
  );
}

export default PropertyCard;