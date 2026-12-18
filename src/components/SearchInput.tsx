import { Box, Button, Group, Input } from "@chakra-ui/react";
import { BsSearch } from "react-icons/bs";
import { useForm } from "react-hook-form";

interface Props {
  onSearch: (gameName: string) => void;
  selectedSearchText?: string;
}
interface FormValues {
  gameName: string;
}


const SearchInput = ({ onSearch }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit = handleSubmit((data) => onSearch(data.gameName));

  if (errors) return null;

  return (
    <Box w="full">
      <form onSubmit={onSubmit}>
        <Group attached w="full">
          <Input
            {...register("gameName")}
            borderRadius={20}
            placeholder="Search games..."
            variant="subtle"
          />
          <Button type="submit" variant="subtle" bg="bg.subtle">
            {<BsSearch />}
          </Button>
        </Group>
      </form>
    </Box>
  );
};

export default SearchInput;
