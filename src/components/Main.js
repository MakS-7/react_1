import './Main.css';
import Card from './Card'

function Main(props)
{
    return (
        <main>
            {/* <h1>Введение в React</h1> */}
            {/* <p>React - это фреймворк для создания SPA.</p> */}
            {/* {console.log(props.db)} */}
            {
                Object.keys(props.db).map
                (
                    element => {
                        return <Card key={ element } persone={props.db[element]} />
                    }
                )
            }
        </main>
    )
}
export default Main;