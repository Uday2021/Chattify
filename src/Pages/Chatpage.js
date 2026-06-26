import React, { useEffect, useState } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import axios from 'axios';
import SideNav from '../components/SideNav/SideNav';

axios.defaults.baseURL = 'http://localhost:3006/api';

const Chatpage = () => {
  const [chats, setChats] = useState([]);

  const fetchChat = async () => {
    const { data } = await axios.get('/chat');
    setChats(data);
  };

  useEffect(() => {
    fetchChat();
  }, []);

  return (
    <Flex>
      <SideNav />
      <Box flex={1} p={4}>
        {chats.map((chat) => (
          <Box key={chat._id} py={2}>
            {chat.chatName}
          </Box>
        ))}
      </Box>
    </Flex>
  );
};

export default Chatpage;
