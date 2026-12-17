import type { GameQuery } from "@/App";
import { Heading } from "@chakra-ui/react";
interface Props {
    gameQuery: GameQuery
}
const GameHeading = ({gameQuery}: Props) => {
    const heading = `${gameQuery?.platform || ''} ${gameQuery?.genre || ''} Games`
  return <Heading>{heading}</Heading>;
};

export default GameHeading;
