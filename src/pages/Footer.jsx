import React, { useState, useEffect } from "react";
import {Box,Container,SimpleGrid,Text,Link,Icon,HStack,VStack,IconButton,useColorModeValue,} from "@chakra-ui/react";
import {FaFacebook,FaTwitter,FaInstagram,FaLinkedin,FaEnvelope,FaPhone,FaYoutube, FaTiktok,FaTelegram,FaArrowUp, FaMapMarkerAlt,} from "react-icons/fa";

const socialLinks = [
  { icon: FaFacebook, label: "Facebook", url: "https://facebook.com/mizantepicourt", color: "#3b5998" },
  { icon: FaTwitter, label: "Twitter", url: "https://twitter.com/mizantepicourt", color: "#1DA1F2" },
  { icon: FaInstagram, label: "Instagram", url: "https://instagram.com/mizantepicourt", color: "#E1306C" },
  { icon: FaLinkedin, label: "LinkedIn", url: "https://linkedin.com/company/mizantepicourt", color: "#0A66C2" },
  { icon: FaTelegram, label: "Telegram", url: "https://t.me/mizantepicourt", color: "#0088cc" },
  { icon: FaYoutube, label: "YouTube", url: "https://youtube.com/mizantepicourt", color: "#FF0000" },
  { icon: FaTiktok, label: "TikTok", url: "https://www.tiktok.com/@mizantepicourt", color: "#000000" },
];

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const bg = useColorModeValue("#0D1B2A", "#1B263B"); // Dark navy + steel blue combo
  const textColor = useColorModeValue("whiteAlpha.900", "gray.200");

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <Box bg={bg} color={textColor} py={10} position="relative" mt="auto">
      <Container maxW="6xl">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
          {/* Contact Info Section */}
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={3}>
              <Icon as={FaMapMarkerAlt} mr={2} color="red.400" />
              Mizan-Tepi Court – Contact Info
            </Text>
            <VStack align="start" spacing={2}>
              <HStack>
                <Icon as={FaMapMarkerAlt} color="red.400" />
                <Text>Bench-Sheko Zone, Mizan Town, Southwest Ethiopia</Text>
              </HStack>
              <HStack>
                <Icon as={FaPhone} color="green.400" />
                <Link href="tel:+251937123456" _hover={{ textDecoration: "underline" }}>
                  +251 937 123 456
                </Link>
              </HStack>
              <HStack>
                <Icon as={FaEnvelope} color="blue.300" />
                <Link href="mailto:info@mizantepicourt.gov.et" _hover={{ textDecoration: "underline" }}>
                  info@mizantepicourt.gov.et
                </Link>
              </HStack>
            </VStack>
          </Box>

          {/* Social Media Section */}
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={3} textAlign="center">
              Follow Us on Social Media
            </Text>
            <HStack wrap="wrap" spacing={4} justify="center">
              {socialLinks.map(({ icon, label, url, color }, index) => (
                <Link
                  key={index}
                  href={url}
                  isExternal
                  aria-label={label}
                  _hover={{
                    transform: "scale(1.2)",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Icon as={icon} boxSize={7} color={color} />
                </Link>
              ))}
            </HStack>
          </Box>
        </SimpleGrid>
      </Container>

      {/* Footer Bottom */}
      <Box textAlign="center" mt={10} pt={4} borderTop="1px solid" borderColor="gray.600">
        <Text fontSize="sm">
          © {new Date().getFullYear()} Mizan-Tepi Court. All rights reserved.
        </Text>
      </Box>

      {/* Scroll-to-Top Button */}
      {showScrollTop && (
        <IconButton
          icon={<FaArrowUp />}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          position="fixed"
          bottom="20px"
          right="20px"
          size="lg"
          colorScheme="blue"
          zIndex="999"
          borderRadius="full"
          boxShadow="lg"
        />
      )}
    </Box>
  );
};

export default Footer;
