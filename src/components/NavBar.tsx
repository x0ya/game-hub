import { HStack, Image } from '@chakra-ui/react'
import logo from '../assets/logo.webp'
import Theme from '../components/Theme'
import SearchInput from './SearchInput'

const NavBar = () => {
  return (
    <HStack marginRight="10px" padding='5px'>
        <Image src={logo} boxSize='60px'/>
        <SearchInput/>
        <Theme/>
    </HStack>
  )
}

export default NavBar;