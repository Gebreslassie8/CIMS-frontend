
import { useState, useEffect } from 'react';
import { Box, Flex, Heading, Text, Avatar, Badge, Stack, SimpleGrid,Stat, StatLabel, StatNumber, StatHelpText, Progress, useToast,Skeleton, Button} from '@chakra-ui/react';
import {  FaBriefcase, FaBalanceScale, FaCalendarAlt, FaUserTie, FaChartLine, FaFileAlt, FaEdit, FaInfoCircle, FaUsers, FaGavel, FaFileUpload} from 'react-icons/fa';
const LawyerOverview = () => {
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  // Mock data - replace with real API calls later
  const mockProfile = {
    name: "Alex Johnson",
    photo: "",
    licenseNumber: "BAR-2022-7890",
    specialization: "Corporate Law",
    firm: "Johnson & Partners",
    yearsOfExperience: 5
  };

  const mockStats = {
    activeCases: 18,
    successRate: 85,
    upcomingHearings: 3
  };

  const mockCases = [
    {
      id: "case-001",
      title: "TechCorp Merger",
      client: "TechCorp Inc.",
      caseId: "C-2023-1001",
      status: "active",
      nextDate: "2023-11-20",
      progress: 65
    },
    {
      id: "case-002",
      title: "Doe vs. Smith",
      client: "Jane Doe",
      caseId: "C-2023-1002",
      status: "active",
      nextDate: "2023-11-25",
      progress: 40
    }
  ];

  // Data for additional sections
  const clientsData = {
    total: 42,
    active: 18,
    closed: 24
  };

  const caseSummary = [
    { type: 'Corporate', active: 8, closed: 12 },
    { type: 'Family', active: 5, closed: 6 },
    { type: 'Criminal', active: 3, closed: 4 },
    { type: 'Intellectual Property', active: 2, closed: 2 }
  ];

  const upcomingHearings = [
    { case: "TechCorp Merger", date: "2023-11-20", court: "District Court 12" },
    { case: "Doe vs. Smith", date: "2023-11-25", court: "Superior Court 5" },
    { case: "State vs. Johnson", date: "2023-11-28", court: "Criminal Court 3" }
  ];

  const recentPetitions = [
    { title: "Motion to Dismiss", client: "TechCorp Inc.", date: "2023-11-10" },
    { title: "Discovery Request", client: "Jane Doe", date: "2023-11-12" },
    { title: "Bail Application", client: "Michael Johnson", date: "2023-11-15" }
  ];

  const recentDocuments = [
    { client: "Sarah Williams", type: "Affidavit", date: "2023-11-14" },
    { client: "Robert Chen", type: "ID Proof", date: "2023-11-16" },
    { client: "Emma Rodriguez", type: "Authorization", date: "2023-11-17" }
  ];

  useEffect(() => {
    // Simulate API loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box p={8}>
        <Skeleton height="120px" mb={6} />
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} height="100px" />
          ))}
        </SimpleGrid>
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} height="60px" mt={4} />
        ))}
      </Box>
    );
  }

  return (
    <Box maxW="container.xl" mx="auto" p={{ base: 4, md: 8 }}>
      {/* Profile Header */}
      <Flex direction={{ base: 'column', md: 'row' }} align="center" mb={8}>
        <Avatar 
          size="xl" 
          name={mockProfile.name} 
          src={mockProfile.photo} 
          mr={{ md: 6 }} 
          mb={{ base: 4, md: 0 }}
        />
        <Box textAlign={{ base: 'center', md: 'left' }}>
          <Heading as="h1" size="lg">
            {mockProfile.name}
            <Badge ml={3} colorScheme="blue" fontSize="lg">
              {mockProfile.licenseNumber}
            </Badge>
          </Heading>
          <Text fontSize="xl" color="gray.600" mt={2}>
            {mockProfile.specialization} • {mockProfile.firm}
          </Text>
          <Text color="gray.500" mt={2}>
            <FaUserTie style={{ display: 'inline', marginRight: '6px' }} />
            {mockProfile.yearsOfExperience} years experience
          </Text>
        </Box>
      </Flex>

      {/* Stats Cards */}
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
        <StatCard 
          icon={FaBriefcase}
          label="Active Cases"
          value={mockStats.activeCases}
          helpText="This month"
          colorScheme="blue"
        />
        <StatCard 
          icon={FaBalanceScale}
          label="Success Rate"
          value={`${mockStats.successRate}%`}
          helpText="Last 12 months"
          colorScheme="green"
        />
        <StatCard 
          icon={FaCalendarAlt}
          label="Upcoming Hearings"
          value={mockStats.upcomingHearings}
          helpText="Next 7 days"
          colorScheme="orange"
        />
      </SimpleGrid>

      {/* Recent Cases */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex justify="space-between" align="center" mb={6}>
          <Heading as="h2" size="md">
            Recent Cases
          </Heading>
          <Button variant="link" colorScheme="blue">
            View All
          </Button>
        </Flex>

        <Stack spacing={4}>
          {mockCases.map((caseItem) => (
            <CaseItem key={caseItem.id} caseItem={caseItem} />
          ))}
        </Stack>
      </Box>

      {/* Performance Chart Placeholder */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaChartLine style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">
            Yearly Performance
          </Heading>
        </Flex>
        <Box 
          bg="gray.50" 
          h="300px" 
          borderRadius="md" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
        >
          <Text color="gray.500">Chart visualization will appear here</Text>
        </Box>
      </Box>

      {/* Additional Sections */}
      
      {/* Total Clients Represented */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaUsers style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">Total Clients Represented</Heading>
        </Flex>
        
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          <StatBox 
            value={clientsData.total} 
            label="Total Clients" 
            colorScheme="blue"
          />
          <StatBox 
            value={clientsData.active} 
            label="Active Cases" 
            colorScheme="green"
          />
          <StatBox 
            value={clientsData.closed} 
            label="Closed Cases" 
            colorScheme="purple"
          />
        </SimpleGrid>
      </Box>

      {/* Active & Closed Case Summary */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaGavel style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">Active & Closed Case Summary</Heading>
        </Flex>
        
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={4}>
          {caseSummary.map((summary, index) => (
            <Box key={index} borderLeftWidth="3px" borderLeftColor="blue.400" pl={3}>
              <Text fontWeight="bold">{summary.type}</Text>
              <Text>Active: {summary.active}</Text>
              <Text>Closed: {summary.closed}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Box>

      {/* Upcoming Hearing Dates */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaGavel style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">Upcoming Hearing Dates</Heading>
        </Flex>
        
        <Stack spacing={4}>
          {upcomingHearings.map((hearing, index) => (
            <Flex key={index} justify="space-between" align="center" p={3} bg="gray.50" borderRadius="md">
              <Box>
                <Text fontWeight="medium">{hearing.case}</Text>
                <Text fontSize="sm" color="gray.600">{hearing.court}</Text>
              </Box>
              <Badge colorScheme="orange">
                {new Date(hearing.date).toLocaleDateString()}
              </Badge>
            </Flex>
          ))}
        </Stack>
      </Box>

      {/* Recently Submitted Petitions */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaFileAlt style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">Recently Submitted Petitions</Heading>
        </Flex>
        
        <Stack spacing={3}>
          {recentPetitions.map((petition, index) => (
            <Flex key={index} justify="space-between" align="center" p={3} borderBottomWidth="1px">
              <Box>
                <Text fontWeight="medium">{petition.title}</Text>
                <Text fontSize="sm" color="gray.600">{petition.client}</Text>
              </Box>
              <Text fontSize="sm">{new Date(petition.date).toLocaleDateString()}</Text>
            </Flex>
          ))}
        </Stack>
      </Box>

      {/* Client Document Manager */}
      <Box bg="white" borderRadius="lg" p={6} boxShadow="sm" mb={8}>
        <Flex align="center" mb={4}>
          <FaFileUpload style={{ marginRight: '8px' }} />
          <Heading as="h2" size="md">Client Document Manager</Heading>
          <Badge ml={2} colorScheme="green">New</Badge>
        </Flex>
        
        <Text mb={4} color="gray.600">
          Upload affidavits, identity proofs, and authorization letters for clients (especially for those unable to represent themselves).
        </Text>
        
        <Button colorScheme="blue" mb={4}>Upload New Document</Button>
        
        <Stack spacing={3}>
          {recentDocuments.map((doc, index) => (
            <Flex key={index} align="center" p={3} bg="gray.50" borderRadius="md">
              <Avatar name={doc.client} size="sm" mr={3} />
              <Box flex="1">
                <Text fontWeight="medium">{doc.client}</Text>
                <Text fontSize="sm" color="gray.600">{doc.type}</Text>
              </Box>
              <Text fontSize="sm">{new Date(doc.date).toLocaleDateString()}</Text>
            </Flex>
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

// Sub-components
const StatCard = ({ icon: Icon, label, value, helpText, colorScheme }) => (
  <Box 
    bg="white" 
    p={6} 
    borderRadius="lg" 
    boxShadow="sm"
    borderLeftWidth="4px"
    borderLeftColor={`${colorScheme}.400`}
  >
    <Stat>
      <Flex align="center">
        <Box 
          as={Icon} 
          size="24px" 
          color={`${colorScheme}.500`} 
          mr={3}
        />
        <StatLabel fontWeight="medium">{label}</StatLabel>
      </Flex>
      <StatNumber fontSize="2xl" mt={2}>{value}</StatNumber>
      <StatHelpText>{helpText}</StatHelpText>
    </Stat>
  </Box>
);

const CaseItem = ({ caseItem }) => (
  <Flex 
    p={4} 
    borderWidth="1px" 
    borderRadius="md" 
    justify="space-between" 
    align="center"
    _hover={{ bg: 'gray.50' }}
  >
    <Box>
      <Text fontWeight="medium">{caseItem.title}</Text>
      <Text fontSize="sm" color="gray.600">
        {caseItem.client} • {caseItem.caseId}
      </Text>
      <Progress value={caseItem.progress} mt={2} size="sm" colorScheme="blue" />
    </Box>
    <Box textAlign="right">
      <Badge colorScheme={
        caseItem.status === 'active' ? 'blue' :
        caseItem.status === 'closed' ? 'green' : 'gray'
      }>
        {caseItem.status}
      </Badge>
      <Text fontSize="sm" color="gray.500" mt={1}>
        Next: {new Date(caseItem.nextDate).toLocaleDateString()}
      </Text>
    </Box>
  </Flex>
);

const StatBox = ({ value, label, colorScheme }) => (
  <Box textAlign="center" p={4} bg={`${colorScheme}.50`} borderRadius="md">
    <Text fontSize="2xl" fontWeight="bold" color={`${colorScheme}.600`}>{value}</Text>
    <Text color={`${colorScheme}.800`}>{label}</Text>
  </Box>
);

export default LawyerOverview;