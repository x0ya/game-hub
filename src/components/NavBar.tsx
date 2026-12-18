import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/logo.webp'
import Theme from '../components/Theme'
import SearchInput from './SearchInput'

interface Props {
  onSearch: (gameName: string) => void;
}

const NavBar = ({ onSearch }: Props) => {
  return (
    <HStack marginRight="10px" padding='5px'>
        <Image src={logo} boxSize='60px'/>
        <SearchInput onSearch={onSearch}/>
        <Theme/>
    </HStack>
  )
}

export default NavBar;