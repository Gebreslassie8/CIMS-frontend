import React, { useState, useEffect } from 'react';
import {Box, Container, SimpleGrid, Image, Text, Button, Heading,VStack,IconButton, Flex,Avatar, Badge,useDisclosure,Modal, ModalOverlay,ModalContent,ModalHeader,ModalCloseButton, ModalBody,ModalFooter,HStack,useColorModeValue,} from '@chakra-ui/react';
import { ChevronLeftIcon, ChevronRightIcon, PhoneIcon, EmailIcon, StarIcon } from '@chakra-ui/icons';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

const slides = [
  {
    src: '/images/c1.jpg',
    alt: 'Mission Slide',
    heading: 'Our Mission',
    text: 'Digitize judicial processes for better service delivery.',
  },
  {
    src: '/images/c2.jpg',
    alt: 'Vision Slide',
    heading: 'Our Vision',
    text: 'Modern, transparent and accessible digital court.',
  },
  {
    src: '/images/c3.jpg',
    alt: 'Objective Slide',
    heading: 'Our Objectives',
    text: 'Register, assign, and manage cases securely.',
  },
  {
    src: '/images/c4.jpg',
    alt: 'Feature Slide',
    heading: 'Core Features',
    text: 'Case registration, appointments, decision logging.',
  },
  {
    src: '/images/c5.jpg',
    alt: 'Benefit Slide',
    heading: 'Benefits',
    text: 'Reduce errors, save time, improve accessibility.',
  },
  {
    src: '/images/client.jpg',
    alt: 'Engagement Slide',
    heading: 'Client Engagement',
    text: 'Remote access, feedback, and transparency.',
  },
];

const highlights = [
  {
    title: 'Mission',
    imageUrl: '/images/ab1.jpg',
    text: 'To develop a secure, user-friendly, and scalable CIMS that enhances justice delivery.',
  },
  {
    title: 'Vision',
    imageUrl: '/images/ab2.jpg',
    text: 'To create a transparent, digital platform empowering legal stakeholders.',
  },
  {
    title: 'Objectives',
    imageUrl: '/images/ab3.jpg',
    text: '1. Register cases\n2. Assign cases\n3. Store data securely\n4. Generate reports',
  },
  {
    title: 'Key Features',
    imageUrl: '/images/ab4.jpg',
    text: 'Appointments, login system, case tracking, feedback, and decision logging.',
  },
  {
    title: 'Impact',
    imageUrl: '/images/secure.jpg',
    text: 'Secure file storage, efficient workflow, reduced cost, improved user trust.',
  },
  {
    title: 'Client Access',
    imageUrl: '/images/client.jpg',
    text: 'Clients can view cases, appointments, and give feedback remotely.',
  },
];

const lawyers = [
  {
    id: 1,
    name: 'John Smith',
    specialization: 'Criminal Law',
    experience: '12 years',
    rating: 4.8,
    imageUrl: '/images/lawyer1.jpg',
    bio: 'Specialized in criminal defense with a track record of successful cases.',
    contact: {
      phone: '+1234567890',
      email: 'john.smith@lawfirm.com'
    },
    motion: {
      floatRadius: 5,
      floatDuration: 8,
      rotateDuration: 20
    }
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    specialization: 'Family Law',
    experience: '8 years',
    rating: 4.6,
    imageUrl: '/images/lawyer2.jpg',
    bio: 'Expert in divorce, child custody, and family mediation cases.',
    contact: {
      phone: '+1987654321',
      email: 'sarah.johnson@lawfirm.com'
    },
    motion: {
      floatRadius: 6,
      floatDuration: 7,
      rotateDuration: 18
    }
  },
  {
    id: 3,
    name: 'Michael Chen',
    specialization: 'Corporate Law',
    experience: '15 years',
    rating: 4.9,
    imageUrl: '/images/lawyer3.jpg',
    bio: 'Corporate legal expert with experience in mergers and acquisitions.',
    contact: {
      phone: '+1122334455',
      email: 'michael.chen@lawfirm.com'
    },
    motion: {
      floatRadius: 4,
      floatDuration: 9,
      rotateDuration: 22
    }
  },
  {
    id: 4,
    name: 'Emily Wilson',
    specialization: 'Immigration Law',
    experience: '7 years',
    rating: 4.7,
    imageUrl: '/images/lawyer4.jpg',
    bio: 'Helping clients navigate complex immigration processes successfully.',
    contact: {
      phone: '+1567890123',
      email: 'emily.wilson@lawfirm.com'
    },
    motion: {
      floatRadius: 5.5,
      floatDuration: 7.5,
      rotateDuration: 19
    }
  }
];

const MotionBox = motion(Box);
const MotionAvatar = motion(Avatar);

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const bgColor = useColorModeValue('gray.50', 'gray.800');

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleLawyerClick = (lawyer) => {
    setSelectedLawyer(lawyer);
    onOpen();
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Slider */}
      <Box position="relative" maxH="500px" overflow="hidden">
        {slides[currentSlide] && (
          <MotionBox
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{
              opacity: { duration: 1 },
              x: { type: 'spring', stiffness: 100, damping: 25 },
            }}
          >
            <Image
              src={slides[currentSlide].src}
              alt={slides[currentSlide].alt}
              maxH="500px"
              objectFit="cover"
              w="100%"
            />
            <Box
              position="absolute"
              bottom="20px"
              left="0"
              right="0"
              color="white"
              textAlign="center"
              bg="rgba(0, 0, 0, 0.4)"
              p={4}
            >
              <Heading as="h3" size="lg">
                {slides[currentSlide].heading}
              </Heading>
              <Text>{slides[currentSlide].text}</Text>
            </Box>
          </MotionBox>
        )}

        <IconButton
          aria-label="Previous Slide"
          icon={<ChevronLeftIcon />}
          position="absolute"
          top="50%"
          left="10px"
          transform="translateY(-50%)"
          onClick={prevSlide}
          colorScheme="whiteAlpha"
        />
        <IconButton
          aria-label="Next Slide"
          icon={<ChevronRightIcon />}
          position="absolute"
          top="50%"
          right="10px"
          transform="translateY(-50%)"
          onClick={nextSlide}
          colorScheme="whiteAlpha"
        />
      </Box>

      {/* Highlight Sections */}
      <Container maxW="100%" px={6} mt={4}>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6} w="100%">
          {highlights.map((item, index) => (
            <Box
              key={index}
              boxShadow="md"
              borderRadius="lg"
              overflow="hidden"
              transition="transform 0.2s"
              _hover={{ transform: 'scale(1.05)', boxShadow: 'lg' }}
              w="100%"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                w="100%"
                h="250px"
                objectFit="cover"
              />
              <VStack p={4} spacing={3} align="center" textAlign="center">
                <Heading as="h4" size="md">
                  {item.title}
                </Heading>
                <Text fontSize="sm" whiteSpace="pre-line">
                  {item.text}
                </Text>
                <Button size="sm" colorScheme="teal">
                  Learn More
                </Button>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>

      {/* Meet Our Lawyers Section */}
      <Container maxW="container.xl" py={10} bg={bgColor} borderRadius="xl" my={10}>
        <Heading as="h2" size="xl" mb={8} textAlign="center" color="teal.600">
          Our Legal Team
        </Heading>
        <Text textAlign="center" mb={10} fontSize="lg" color="gray.600">
          Meet our experienced attorneys ready to assist you
        </Text>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} spacing={6}>
          {lawyers.map((lawyer) => (
            <MotionBox
              key={lawyer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                y: [0, -lawyer.motion.floatRadius, 0, lawyer.motion.floatRadius, 0],
              }}
              transition={{
                opacity: { duration: 0.5 },
                y: {
                  duration: lawyer.motion.floatDuration,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "lg"
              }}
              onClick={() => handleLawyerClick(lawyer)}
            >
              <Box
                borderWidth="1px"
                borderRadius="xl"
                overflow="hidden"
                boxShadow="md"
                bg="white"
                cursor="pointer"
                p={6}
                textAlign="center"
                height="100%"
                display="flex"
                flexDirection="column"
                alignItems="center"
              >
                <MotionBox
                  position="relative"
                  width="120px"
                  height="120px"
                  mb={6}
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: lawyer.motion.rotateDuration,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <MotionAvatar
                    size="xl"
                    src={lawyer.imageUrl}
                    name={lawyer.name}
                    position="absolute"
                    top="50%"
                    left="50%"
                    mt="-40px"
                    ml="-40px"
                    whileHover={{ scale: 1.1 }}
                  />
                </MotionBox>
                <VStack spacing={3} flexGrow={1}>
                  <Heading as="h3" size="md" color="teal.700">
                    {lawyer.name}
                  </Heading>
                  <Badge colorScheme="teal" fontSize="sm" px={2} py={1}>
                    {lawyer.specialization}
                  </Badge>
                  <Text fontSize="sm" color="gray.600">
                    {lawyer.experience} experience
                  </Text>
                  <Flex align="center" justify="center">
                    {Array(5)
                      .fill('')
                      .map((_, i) => (
                        <StarIcon
                          key={i}
                          color={i < Math.floor(lawyer.rating) ? 'yellow.400' : 'gray.300'}
                        />
                      ))}
                    <Text ml={1} fontSize="sm" color="gray.600">
                      ({lawyer.rating})
                    </Text>
                  </Flex>
                  <Button
                    mt={4}
                    colorScheme="teal"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLawyerClick(lawyer);
                    }}
                  >
                    View Profile
                  </Button>
                </VStack>
              </Box>
            </MotionBox>
          ))}
        </SimpleGrid>
      </Container>

      {/* Lawyer Details Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontSize="2xl" color="teal.700">
            {selectedLawyer?.name}'s Profile
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedLawyer && (
              <Flex direction={{ base: 'column', md: 'row' }} gap={8} align="center">
                <Box textAlign="center">
                  <MotionBox
                    position="relative"
                    width="120px"
                    height="120px"
                    mb={6}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: selectedLawyer.motion.rotateDuration,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <MotionAvatar
                      size="xl"
                      src={selectedLawyer.imageUrl}
                      name={selectedLawyer.name}
                      position="absolute"
                      top="50%"
                      left="50%"
                      mt="-40px"
                      ml="-40px"
                    />
                  </MotionBox>
                  <Text mt={4} fontSize="lg" fontWeight="bold">
                    {selectedLawyer.specialization}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    {selectedLawyer.experience} experience
                  </Text>
                  <Flex justify="center" mt={2}>
                    {Array(5)
                      .fill('')
                      .map((_, i) => (
                        <StarIcon
                          key={i}
                          color={i < Math.floor(selectedLawyer.rating) ? 'yellow.400' : 'gray.300'}
                        />
                      ))}
                  </Flex>
                </Box>
                <Box flex={1}>
                  <Text mb={4}>{selectedLawyer.bio}</Text>
                  <VStack spacing={3} align="start">
                    <Button
                      leftIcon={<PhoneIcon />}
                      variant="outline"
                      colorScheme="teal"
                      size="sm"
                    >
                      {selectedLawyer.contact.phone}
                    </Button>
                    <Button
                      leftIcon={<EmailIcon />}
                      variant="outline"
                      colorScheme="teal"
                      size="sm"
                    >
                      {selectedLawyer.contact.email}
                    </Button>
                  </VStack>
                </Box>
              </Flex>
            )}
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="teal" mr={3} onClick={onClose}>
              Close
            </Button>
            <Button colorScheme="teal" variant="outline">
              Schedule Consultation
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Footer />
    </>
  );
};

export default HomePage;