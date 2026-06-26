import React from 'react';
import { Box, VStack, Text, Flex } from '@chakra-ui/react';
import { useHistory, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Chats', path: '/chats' },
];

const SideNav = () => {
  const history = useHistory();
  const location = useLocation();

  return (
    <Box
      w="220px"
      minH="100vh"
      bg="gray.50"
      borderRight="1px"
      borderColor="gray.200"
      p={4}
    >
      <Text fontSize="2xl" fontWeight="bold" mb={6} color="teal.500">
        Chattify
      </Text>
      <VStack align="stretch" spacing={1}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Flex
              key={item.path}
              px={3}
              py={2}
              borderRadius="md"
              cursor="pointer"
              bg={isActive ? 'teal.500' : 'transparent'}
              color={isActive ? 'white' : 'gray.700'}
              _hover={{ bg: isActive ? 'teal.600' : 'gray.100' }}
              onClick={() => history.push(item.path)}
            >
              <Text fontSize="sm" fontWeight={isActive ? 'semibold' : 'normal'}>
                {item.label}
              </Text>
            </Flex>
          );
        })}
      </VStack>
    </Box>
  );
};

export default SideNav;
