import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  VStack,
  useToast,
} from '@chakra-ui/react';

const Settings = () => {
  const toast = useToast();

  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('johndoe@example.com');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleUpdate = () => {
    // You would replace this with your API logic
    toast({
      title: 'Settings updated.',
      description: 'Your preferences have been saved.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box maxW="500px" mx="auto" p={6} mt={10} bg="white" boxShadow="md" borderRadius="xl">
      <Heading mb={6} size="lg" textAlign="center">
        Account Settings
      </Heading>
      <VStack spacing={4}>
        <FormControl>
          <FormLabel>Full Name</FormLabel>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
        </FormControl>
        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        </FormControl>
        <FormControl>
          <FormLabel>Current Password</FormLabel>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter current password" />
        </FormControl>
        <FormControl>
          <FormLabel>New Password</FormLabel>
          <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" />
        </FormControl>
        <Button colorScheme="blue" w="full" onClick={handleUpdate}>
          Save Changes
        </Button>
      </VStack>
    </Box>
  );
};

export default Settings;
