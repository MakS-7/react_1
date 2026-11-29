import './Card.css'
import male from '../icons/male.png'
import female from '../icons/female.png'

function Card(props)
{
    return (
        <div className='card'>
            <img src={props.persone.photo} alt="card" /><br />
            <img className="pol" src={ props.persone.pol === 'male' ? male : female } alt="pol"/>
            <div className="name">{props.persone.name} {props.persone.surname} {props.persone.age}</div>
        </div>
    )
}
export default Card;