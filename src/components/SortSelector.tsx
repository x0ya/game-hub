import { Box, Button, Menu, Portal } from '@chakra-ui/react'

const SortSelector = () => {
  return (
      <Box>
        <Menu.Root>
          <Menu.Trigger asChild>
            <Button variant="outline">
              sort
            </Button>
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item>1</Menu.Item>
                <Menu.Item>1</Menu.Item>
                <Menu.Item>1</Menu.Item>
                <Menu.Item>1</Menu.Item>
                <Menu.Item>1</Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Box>
  )
}

export default SortSelector