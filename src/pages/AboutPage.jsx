import React, { useState } from "react";
import {
  Box,
  Container,
  Text,
  VStack,
  SimpleGrid,
  Button,
  Image,
  Card,
  CardBody,
  CardFooter,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  useDisclosure,
} from "@chakra-ui/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AboutPage = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleReadMore = (feature) => {
    setSelectedFeature(feature);
    onOpen();
  };

  const features = [
    {
      title: "🌟 Our Mission",
      description:
        "To develop a secure, user-friendly, and scalable Court Information Management System that digitizes judicial processes, enhances service delivery, and reduces inefficiencies in the Sheka Zone 1st Instant Court.",
      detail:
        "The mission is derived from the urgent need to modernize judicial workflows. By reducing manual paperwork, improving data security, and offering centralized digital access to stakeholders such as judges, clients, and court staff, the mission supports the broader goal of justice transformation and transparency in the court system.",
      imageUrl: "/images/ab1.jpg",
    },
    {
      title: "👁 Our Vision",
      description:
        "To create a modern, transparent, and accessible digital justice platform that simplifies court operations, fosters trust, and empowers legal stakeholders through efficient digital services.",
      detail:
        "The long-term vision of this system is to become a cornerstone for digital justice delivery, allowing remote access to appointments, improving communication between court actors, and enabling clients to interact with court data securely and efficiently. It promotes government transparency and public trust in judicial processes.",
      imageUrl: "/images/ab2.jpg",
    },
    {
      title: "🎯 Our Objectives",
      description:
        "1. Register and manage civil and criminal cases\n2. Assign cases and appointments digitally\n3. Secure data access and storage\n4. Generate reports\n5. Improve transparency and reduce workload",
      detail:
        "Specific objectives include:\n- Building a centralized database for case and appointment management\n- Enhancing the efficiency of assigning cases to judges\n- Reducing data loss and physical record risks\n- Supporting user privileges for secure access and updates\n- Providing an administrative dashboard for oversight",
      imageUrl: "/images/ab3.jpg",
    },
    {
      title: "🔍 Features & Capabilities",
      description:
        "🔹 Case registration and assignment\n🔹 Appointment scheduling\n🔹 Decision recording and feedback\n🔹 Secure login and role-based access\n🔹 Automated reporting and data search",
      detail:
        "Key features include:\n- Secure login system for all roles (Judge, Admin, Advocator, Client)\n- Role-based access and responsibilities\n- Case creation, update, deletion, and viewing\n- Giving appointments and recording decisions\n- Clients can give feedback/comments online",
      imageUrl: "/images/ab4.jpg",
    },
    {
      title: "💡 Impact & Benefits",
      description:
        "⚖️ Fast and secure access to justice\n🗂 Reduced paperwork and errors\n🌐 Remote access to appointments and case status\n🔒 Enhanced data security and transparency\n👨‍⚖️ Improved service for judges, clients, and staff",
      detail:
        "Benefits include:\n- Secure case tracking and data storage\n- Easy access to court decisions\n- Reduced resource wastage (paper, time, human effort)\n- Remote appointment notifications\n- Increased efficiency, accuracy, and trust in the court system",
      imageUrl: "/images/ab5.jpg",
    },
  ];

  return (
    <>
      <Navbar />

      <Container maxW="100%" mt={{ base: 4, md: 10 }} px={{ base: 4, md: 0 }}>
        <VStack spacing={{ base: 3, md: 5 }} align="center">
          <Text fontSize={{ base: "xl", md: "3xl" }} fontWeight="bold" color="teal.600">
            About Court Information Management System (CIMS)
          </Text>

          <Text
            textAlign="center"
            px={{ base: 2, md: 5 }}
            fontSize={{ base: "md", md: "lg" }}
            color="gray.700"
          >
            CIMS is a web-based system designed to modernize and streamline the operations of
            Sheka Zone 1st Instant Court. It simplifies case handling, improves accessibility,
            and supports efficient justice delivery.
          </Text>

          {/* Feature Cards */}
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8} mt={5} w="100%">
            {features.map((feature, index) => (
              <Card
                key={index}
                boxShadow="lg"
                borderRadius="md"
                overflow="hidden"
                transition="transform 0.2s"
                _hover={{ transform: "scale(1.03)", boxShadow: "xl" }}
              >
                <Box w="100%" h="0" pt="60%" position="relative">
                  <Image
                    src={feature.imageUrl}
                    alt={feature.title}
                    position="absolute"
                    top="0"
                    left="0"
                    w="100%"
                    h="80%"
                    objectFit="cover"
                  />
                </Box>

                <CardBody>
                  <Text fontSize="xl" fontWeight="bold" color="teal.700">
                    {feature.title}
                  </Text>
                  <Text mt={2} whiteSpace="pre-line" color="gray.600">
                    {feature.description}
                  </Text>
                </CardBody>

                <CardFooter>
                  <Button mt={3} colorScheme="teal" size="sm" onClick={() => handleReadMore(feature)}>
                    Read More
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>

      <Footer />

      {/* Modal for Details */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{selectedFeature?.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody whiteSpace="pre-line" color="gray.700">
            {selectedFeature?.detail}
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AboutPage;
