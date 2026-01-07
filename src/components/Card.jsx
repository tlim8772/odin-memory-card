import './Card.css';

export function Card(props) {
  const {
    imageUrl,
    name,
    click,
  } = props

  return (
    <div className='card' onClick={click}>
      <img src={imageUrl} />
      <div>{name}</div>
    </div>
  )
}