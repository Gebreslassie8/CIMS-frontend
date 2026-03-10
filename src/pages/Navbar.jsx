import React from "react";
import { Link } from "react-router-dom";
import { 
  Box, 
  Flex, 
  IconButton, 
  Image, 
  Text, 
  useDisclosure, 
  Collapse, 
  Menu, 
  MenuButton, 
  MenuList, 
  MenuItem, 
  Button,
  Badge
} from "@chakra-ui/react";
import {
  FaUser,
  FaBookOpen,
  FaSearch,
  FaChevronDown,
  FaCalendar,
  FaRegClock,
  FaFileAlt,
  FaMoneyBillWave,
  FaComments,
  FaVideo,
  FaGavel,
  FaBalanceScale,
  FaUserTie,
  FaFileContract,
  FaCalendarAlt
} from "react-icons/fa";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";

const Navbar = () => {
  const { isOpen, onToggle } = useDisclosure();

  // Desktop services dropdown
  const {
    isOpen: isServicesOpen,
    onOpen: onServicesOpen,
    onClose: onServicesClose,
  } = useDisclosure();

  // 🔥 Mobile services dropdown — FIXED (this was missing)
  const {
    isOpen: isMobileServicesOpen,
    onToggle: onMobileServicesToggle
  } = useDisclosure();

  const pendingAppointments = 2;

  return (
    <Box bg="teal.700" color="white" px={4}>
      <Flex h={16} alignItems="center" justifyContent="space-between">
        
        {/* Logo */}
        <Flex alignItems="center">
          <Image src="/logo.ico" alt="court" boxSize="40px" borderRadius="full" />
          <Text ml={3} fontWeight="bold">
            Court Information System
          </Text>
        </Flex>

        {/* Hamburger */}
        <IconButton
          size="md"
          icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
          aria-label="Toggle Navigation"
          display={{ md: "none" }}
          onClick={onToggle}
        />

        {/* Desktop Navigation */}
        <Flex display={{ base: "none", md: "flex" }} ml={10} alignItems="center" gap={6}>
          <Link to="/"><Text _hover={{ textDecoration: "underline" }}>Home</Text></Link>
          <Link to="/about"><Text _hover={{ textDecoration: "underline" }}>About</Text></Link>
          <Link to="/contact"><Text _hover={{ textDecoration: "underline" }}>Contact</Text></Link>

          {/* Desktop Services Dropdown */}
          <Box onMouseEnter={onServicesOpen} onMouseLeave={onServicesClose}>
            <Menu isOpen={isServicesOpen}>
              <MenuButton 
                as={Button} 
                variant="link" 
                rightIcon={<FaChevronDown />} 
                color="white"
              >
                Services
                {pendingAppointments > 0 && (
                  <Badge ml={1} colorScheme="red" borderRadius="full" fontSize="0.7em">
                    {pendingAppointments}
                  </Badge>
                )}
              </MenuButton>

              <MenuList bg="white" color="gray.800" zIndex={999}>
                
                {/* Example: Advocate Directory */}
                <MenuItem as={Link} to="/advocate-list" icon={<FaUserTie />}>
                  Advocate Directory
                </MenuItem>

                <MenuItem as={Link} to="/closed-case-summaries" icon={<FaFileContract />}>
                  Closed Case Summaries
                </MenuItem>

                <MenuItem as={Link} to="/court-schedule" icon={<FaCalendarAlt />}>
                  Public Court Schedule
                </MenuItem>

                <MenuItem as={Link} to="/case-lookup" icon={<FaSearch />}>
                  Case Lookup
                </MenuItem>

                <MenuItem as={Link} to="/file-case" icon={<FaFileAlt />}>
                  File New Case
                </MenuItem>

                <MenuItem as={Link} to="/calendar" icon={<FaCalendar />}>
                  Court Calendar
                </MenuItem>

                <MenuItem as={Link} to="/appointments" icon={<FaRegClock />}>
                  Appointment Status
                  {pendingAppointments > 0 && (
                    <Badge ml={2} colorScheme="red" borderRadius="full" fontSize="0.7em">
                      {pendingAppointments}
                    </Badge>
                  )}
                </MenuItem>

                <MenuItem as={Link} to="/virtual-hearings" icon={<FaVideo />}>
                  Virtual Hearings
                </MenuItem>

                <MenuItem as={Link} to="/pay-fines" icon={<FaMoneyBillWave />}>
                  Pay Fines Online
                </MenuItem>

                <MenuItem as={Link} to="/business-rules" icon={<FaGavel />}>
                  Court Business Rules
                </MenuItem>

                <MenuItem as={Link} to="/resources" icon={<FaBookOpen />}>
                  Legal Resources
                </MenuItem>

                <MenuItem as={Link} to="/feedback" icon={<FaComments />}>
                  Submit Feedback
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>

          <Link to="/login">
            <Flex alignItems="center">
              <FaUser style={{ marginRight: "6px" }} />
              <Text>Sign In</Text>
            </Flex>
          </Link>
        </Flex>
      </Flex>

      {/* Mobile Navigation */}
      <Collapse in={isOpen} animateOpacity>
        <Flex direction="column" display={{ md: "none" }} mt={4} gap={3}>
          <Link to="/"><Text>Home</Text></Link>
          <Link to="/about"><Text>About</Text></Link>
          <Link to="/contact"><Text>Contact</Text></Link>

          {/* 🔽 Mobile Services Toggle */}
          <Flex align="center" onClick={onMobileServicesToggle} cursor="pointer">
            <Text fontWeight="bold">Services</Text>
            <FaChevronDown 
              style={{ marginLeft: "6px", transition: "0.3s", transform: isMobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)" }}
            />
          </Flex>

          {/* Mobile Services Dropdown */}
          <Collapse in={isMobileServicesOpen} animateOpacity>
            <Box ml={4} mt={2}>

              <Link to="/advocate-list"><Flex align="center" mb={2}><FaUserTie /><Text ml={2}>Advocate Directory</Text></Flex></Link>
              <Link to="/closed-case-summaries"><Flex align="center" mb={2}><FaFileContract /><Text ml={2}>Closed Case Summaries</Text></Flex></Link>
              <Link to="/court-schedule"><Flex align="center" mb={2}><FaCalendarAlt /><Text ml={2}>Public Court Schedule</Text></Flex></Link>

              <Link to="/case-lookup"><Flex align="center" mb={2}><FaSearch /><Text ml={2}>Case Lookup</Text></Flex></Link>
              <Link to="/file-case"><Flex align="center" mb={2}><FaFileAlt /><Text ml={2}>File New Case</Text></Flex></Link>
              <Link to="/calendar"><Flex align="center" mb={2}><FaCalendar /><Text ml={2}>Court Calendar</Text></Flex></Link>

              <Link to="/appointments">
                <Flex align="center" mb={2}>
                  <FaRegClock />
                  <Text ml={2}>Appointment Status</Text>
                  {pendingAppointments > 0 && (
                    <Badge ml={2} colorScheme="red" borderRadius="full">{pendingAppointments}</Badge>
                  )}
                </Flex>
              </Link>

              <Link to="/virtual-hearings"><Flex align="center" mb={2}><FaVideo /><Text ml={2}>Virtual Hearings</Text></Flex></Link>
              <Link to="/pay-fines"><Flex align="center" mb={2}><FaMoneyBillWave /><Text ml={2}>Pay Fines</Text></Flex></Link>
              <Link to="/business-rules"><Flex align="center" mb={2}><FaGavel /><Text ml={2}>Business Rules</Text></Flex></Link>
              <Link to="/resources"><Flex align="center" mb={2}><FaBookOpen /><Text ml={2}>Legal Resources</Text></Flex></Link>
              <Link to="/feedback"><Flex align="center" mb={2}><FaComments /><Text ml={2}>Feedback</Text></Flex></Link>

            </Box>
          </Collapse>

          <Link to="/login">
            <Flex alignItems="center" mt={2}>
              <FaUser style={{ marginRight: "8px" }} />
              <Text>Sign In</Text>
            </Flex>
          </Link>
        </Flex>
      </Collapse>
    </Box>
  );
};

export default Navbar;
