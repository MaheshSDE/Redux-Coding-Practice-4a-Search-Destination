import './index.css'

const DestinationItem = ({destinationDetails}) => {
  const {imgUrl, name, description, location} = destinationDetails

  return (
    <li className="destination-item">
      <img src={imgUrl} alt={name} className="destination-image" />
      <div className="destination-info">
        <p className="name">{name}</p>
        <p className="description">{description}</p>
        <p className="location">{location}</p>
      </div>
    </li>
  )
}

export default DestinationItem
