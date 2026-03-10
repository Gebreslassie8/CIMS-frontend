import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  Input,
  Text,
  VStack,
  HStack,
  Icon,
  useToast,
  SimpleGrid,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaBold,
  FaItalic,
  FaUnderline,
  FaStrikethrough,
  FaUndo,
  FaRedo,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaListUl,
  FaListOl,
  FaLink,
  FaHighlighter,
  FaPalette,
  FaClock,
} from "react-icons/fa";
import { ChevronDownIcon } from "@chakra-ui/icons";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    messageBox: null,
  });
  const [errors, setErrors] = useState({});
  const toast = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.message || formData.message.trim() === "")
      newErrors.message = "Message is required";
    return newErrors;
  };

  const execCmd = (command, value = null) => {
    document.execCommand(command, false, value);
    formData.messageBox?.focus();
  };

  const insertLink = () => {
    const url = prompt("Enter URL:");
    if (url) execCmd("createLink", url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length === 0) {
      const messageHTML = formData.messageBox?.innerHTML || "";
      console.log("Form Data:", {
        name: formData.name,
        email: formData.email,
        message: messageHTML,
      });
      toast({
        title: "Message Sent Successfully!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      setFormData({ name: "", email: "", message: "", messageBox: null });
      if (formData.messageBox) formData.messageBox.innerHTML = "";
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <>
      <Navbar />

      <Box bg="teal.600" py={10} textAlign="center" color="white">
        <Text fontSize="3xl" fontWeight="bold">
          Contact Mizan-Tepi Court
        </Text>
        <Text mt={2}>
          Serving justice efficiently — Reach out to us with questions or feedback.
        </Text>
      </Box>

      <Container maxW="6xl" mt={10} mb={20}>
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
          {/* Contact Info */}
          <Box pr={{ md: 10 }} border={{ md: "2px solid #e2e8f0" }}>
            <Text fontSize="2xl" fontWeight="bold" mb={6}>
              Court Contact Details
            </Text>
            <VStack align="start" spacing={4}>
              <HStack align="start">
                <Icon as={FaMapMarkerAlt} color="red.500" boxSize={6} />
                <Text>Mizan-Tepi, Bench-Sheko Zone, Southwest Ethiopia</Text>
              </HStack>
              <HStack>
                <Icon as={FaPhone} color="green.500" boxSize={5} />
                <Text>+251-937-123-456</Text>
              </HStack>
              <HStack>
                <Icon as={FaEnvelope} color="blue.400" boxSize={5} />
                <Text>mizantepi.court@gov.et</Text>
              </HStack>
              <HStack>
                <Icon as={FaGlobe} color="purple.500" boxSize={5} />
                <Text>www.mizantepicourt.gov.et</Text>
              </HStack>
              <HStack align="start">
                <Icon as={FaClock} color="orange.400" boxSize={5} />
                <Text>
                  <strong>Working Hours:</strong><br />
                  Monday – Friday: 8:30 AM – 5:30 PM<br />
                  Saturday – Sunday: Closed
                </Text>
              </HStack>
            </VStack>
          </Box>

          {/* Contact Form */}
          <Box>
            <Text fontSize="2xl" fontWeight="bold" mb={6}>
              Send Us a Message
            </Text>
            <Box as="form" onSubmit={handleSubmit} p={5} boxShadow="md" borderRadius="md">
              <FormControl isInvalid={errors.name} mb={3}>
                <Input
                  type="text"
                  name="name"
                  placeholder="Enter Full Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </FormControl>
              <FormControl isInvalid={errors.email} mb={3}>
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </FormControl>
              <FormControl isInvalid={errors.message} mb={3}>
                <Box mb={2}>
                  <HStack spacing={1} flexWrap="wrap">
                    <Button size="sm" onClick={() => execCmd("bold")}><FaBold /></Button>
                    <Button size="sm" onClick={() => execCmd("italic")}><FaItalic /></Button>
                    <Button size="sm" onClick={() => execCmd("underline")}><FaUnderline /></Button>
                    <Button size="sm" onClick={() => execCmd("strikeThrough")}><FaStrikethrough /></Button>
                    <Button size="sm" onClick={() => execCmd("undo")}><FaUndo /></Button>
                    <Button size="sm" onClick={() => execCmd("redo")}><FaRedo /></Button>
                    <Button size="sm" onClick={() => execCmd("justifyLeft")}><FaAlignLeft /></Button>
                    <Button size="sm" onClick={() => execCmd("justifyCenter")}><FaAlignCenter /></Button>
                    <Button size="sm" onClick={() => execCmd("justifyRight")}><FaAlignRight /></Button>
                    <Button size="sm" onClick={() => execCmd("insertUnorderedList")}><FaListUl /></Button>
                    <Button size="sm" onClick={() => execCmd("insertOrderedList")}><FaListOl /></Button>
                    <Button size="sm" onClick={insertLink}><FaLink /></Button>
                    <Menu>
                      <MenuButton as={Button} size="sm" rightIcon={<ChevronDownIcon />}><FaPalette /></MenuButton>
                      <MenuList>
                        {["red", "blue", "green", "orange", "purple", "black"].map((color) => (
                          <MenuItem key={color} onClick={() => execCmd("foreColor", color)}>
                            <Box w="100%" h="20px" bg={color} borderRadius="md" />
                          </MenuItem>
                        ))}
                      </MenuList>
                    </Menu>
                    <Menu>
                      <MenuButton as={Button} size="sm" rightIcon={<ChevronDownIcon />}><FaHighlighter /></MenuButton>
                      <MenuList>
                        {["yellow", "lightblue", "lightgreen", "lightpink"].map((color) => (
                          <MenuItem key={color} onClick={() => execCmd("hiliteColor", color)}>
                            <Box w="100%" h="20px" bg={color} borderRadius="md" />
                          </MenuItem>
                        ))}
                      </MenuList>
                    </Menu>
                  </HStack>
                </Box>
                <Box
                  name="message"
                  contentEditable
                  ref={(el) => (formData.messageBox = el)}
                  onInput={(e) =>
                    setFormData({
                      ...formData,
                      message: e.currentTarget.innerHTML,
                    })
                  }
                  placeholder="Write Your Message"
                  minH="150px"
                  border="1px solid #CBD5E0"
                  borderRadius="md"
                  p={3}
                  bg="white"
                  _focus={{ outline: "none", borderColor: "blue.400" }}
                  dangerouslySetInnerHTML={{ __html: formData.message }}
                />
              </FormControl>

              <Button type="submit" colorScheme="blue" w="full">
                Send Message
              </Button>
            </Box>
          </Box>
        </SimpleGrid>

        {/* Google Map */}
        <Box mt={10}>
          <Text fontSize="2xl" fontWeight="bold" mb={4}>
            Visit Us
          </Text>
          <Box w="100%" h="400px" borderRadius="md" overflow="hidden" boxShadow="lg">
            <iframe
              title="Mizan-Tepi Court Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.239186484552!2d35.58777631432483!3d6.996739995002372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17c47058f2a4c187%3A0x2335bcb2be57b938!2sMizan%20Tepi%20University!5e0!3m2!1sen!2set!4v1683277473276!5m2!1sen!2set"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Box>
        </Box>
      </Container>

      <Footer />
    </>
  );
};

export default ContactPage;
