import { Base_Button } from '../components/atoms/Button'
import { useNavigate } from 'react-router'

export default function Main_Page(){
    const navigate = useNavigate()
    return(
        <Button onClick={() => navigate('/game')}>Zaisti</Button>
    )
}