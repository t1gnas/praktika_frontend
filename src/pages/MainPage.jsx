import { BaseButton } from "../components/atoms/BaseButton"
import { useNavigate } from 'react-router'

export default function MainPage(){
    const navigate = useNavigate()
    return(
        <BaseButton onClick={() => navigate('/game')}>Zaisti</BaseButton>
    )
}