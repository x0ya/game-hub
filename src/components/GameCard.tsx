import { Card, Heading, HStack, Image } from "@chakra-ui/react";
import { type Game } from "@/hooks/useGames";
import PlatformIconList from "./PlatformIconList";
import CriticScore from "./CriticScore";
import getCroppedImageUrl from "@/services/img-url";
import Emoji from "./Emoji";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card.Root>
      <Image
        src={getCroppedImageUrl(game.background_image)}
        borderRadius={10}
      />
      <Card.Body>
        <HStack justifyContent="space-between">
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
        <Heading>{game.name}<Emoji rating={game.rating_top}/></Heading>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;
