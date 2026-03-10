import { useState, useEffect } from 'react';
import { 
  Box, Flex, Heading, Select, Text, Grid, GridItem, 
  Button, useToast, Skeleton, useBreakpointValue,
  Card, CardHeader, CardBody, CardFooter,
  Stack, HStack, VStack, Divider,
  Avatar, Badge, Icon, Tooltip,
  Table, Thead, Tbody, Tr, Th, Td,
  Input, InputGroup, InputLeftElement,
  Modal, ModalOverlay, ModalContent,
  ModalHeader, ModalBody, ModalFooter,
  ModalCloseButton, useDisclosure,
  Progress, Stat, StatLabel, StatNumber,
  SimpleGrid, Tag, TagLabel, TagLeftIcon
} from '@chakra-ui/react';
import { 
  FaInfoCircle, FaFileAlt, FaEdit, FaSearch,
  FaCalendarAlt, FaUserTie, FaClock, FaExclamationTriangle,
  FaCheckCircle, FaPaperclip, FaDownload, FaUpload,
  FaChartBar, FaBalanceScale, FaHistory, FaCalendarCheck,
  FaFilter, FaSortAmountDown, FaEllipsisV, FaPhoneAlt,
  FaEnvelope, FaMapMarkerAlt, FaChevronRight,
  FaBriefcase, FaDollarSign, FaChartLine, FaFileContract,
  FaGavel, FaUserFriends, FaRegCalendarCheck,
  FaRegFileAlt, FaRegClock
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { format, parseISO, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns';

// Fix motion deprecation warning
const MotionBox = motion.create(Box);

// Professional ProgressBar Component
const ProgressBar = ({ value, colorScheme = 'blue', height = '8px', showLabel = true }) => {
  const getColorScheme = (val) => {
    if (val >= 80) return 'green';
    if (val >= 60) return 'blue';
    if (val >= 40) return 'yellow';
    if (val >= 20) return 'orange';
    return 'red';
  };

  const finalColorScheme = colorScheme || getColorScheme(value);

  return (
    <Box>
      <Flex justify="space-between" align="center" mb={2}>
        {showLabel && (
          <Text fontSize="sm" fontWeight="medium" color="gray.700">
            Progress: {value}%
          </Text>
        )}
        <Text fontSize="xs" color="gray.500" fontWeight="medium">
          {value}%
        </Text>
      </Flex>
      <Progress
        value={value}
        size="sm"
        height={height}
        borderRadius="full"
        colorScheme={finalColorScheme}
        sx={{
          '& > div': {
            transition: 'width 0.6s ease-in-out'
          }
        }}
      />
      <Flex justify="space-between" fontSize="xs" color="gray.500" mt={1}>
        <Text>Filed</Text>
        <Text>Under Review</Text>
        <Text>Hearing</Text>
        <Text>Decision</Text>
        <Text>Closed</Text>
      </Flex>
    </Box>
  );
};

// Enhanced CaseStatusBadge Component
const CaseStatusBadge = ({ status, size = 'md' }) => {
  const statusConfig = {
    filed: { label: 'Filed', color: 'blue', icon: FaRegFileAlt },
    under_review: { label: 'Under Review', color: 'yellow', icon: FaSearch },
    hearing_scheduled: { label: 'Hearing Scheduled', color: 'purple', icon: FaCalendarAlt },
    decision_pending: { label: 'Decision Pending', color: 'orange', icon: FaGavel },
    closed: { label: 'Closed', color: 'green', icon: FaCheckCircle },
    active: { label: 'Active', color: 'green', icon: FaCheckCircle },
    pending: { label: 'Pending', color: 'orange', icon: FaClock },
  };

  const config = statusConfig[status] || { label: status, color: 'gray', icon: FaInfoCircle };
  const StatusIcon = config.icon;

  return (
    <Badge
      colorScheme={config.color}
      size={size}
      variant="subtle"
      borderRadius="full"
      px={3}
      py={1}
      display="flex"
      alignItems="center"
      gap={2}
      fontSize="xs"
      fontWeight="medium"
      textTransform="uppercase"
      letterSpacing="wide"
    >
      <Icon as={StatusIcon} boxSize="10px" />
      {config.label}
    </Badge>
  );
};

// Timeline Component
const Timeline = ({ events }) => {
  return (
    <VStack spacing={0} align="stretch">
      {events.map((event, index) => (
        <HStack key={index} spacing={4} py={3} borderBottomWidth={index < events.length - 1 ? "1px" : "0"}
          borderColor="gray.100">
          <Box position="relative">
            <Box
              w="12px"
              h="12px"
              borderRadius="full"
              bg={event.completed ? "green.500" : "blue.500"}
              borderWidth="2px"
              borderColor="white"
              boxShadow="sm"
            />
            {index < events.length - 1 && (
              <Box
                position="absolute"
                top="12px"
                left="5px"
                w="2px"
                h="calc(100% + 16px)"
                bg="gray.200"
              />
            )}
          </Box>
          <Box flex={1}>
            <Text fontSize="sm" fontWeight="medium">{event.title}</Text>
            <Text fontSize="xs" color="gray.500">{event.date}</Text>
            {event.description && (
              <Text fontSize="xs" color="gray.600" mt={1}>{event.description}</Text>
            )}
          </Box>
          {event.completed && (
            <Icon as={FaCheckCircle} color="green.500" />
          )}
        </HStack>
      ))}
    </VStack>
  );
};

const CaseProgress = () => {
    // Mock data with enhanced details
    const mockCases = [
        {
            id: 'C-2023-0456',
            title: 'Smith vs. Acme Corporation',
            status: 'under_review',
            progress: 45,
            filingDate: '2023-05-15',
            nextHearing: '2023-08-20',
            assignedTo: 'Atty. Michael Johnson',
            clientName: 'John Smith',
            caseType: 'Commercial Litigation',
            priority: 'high',
            description: 'Breach of contract dispute involving proprietary technology.',
            court: 'District Court - Southern District',
            judge: 'Hon. Sarah Williams',
            billingHours: 32.5,
            billingAmount: 9750,
            documents: 15,
            lastUpdated: '2023-06-10',
            timeline: [
                { title: 'Case Filed', date: 'May 15, 2023', completed: true },
                { title: 'Initial Review', date: 'May 30, 2023', completed: true },
                { title: 'Discovery Phase', date: 'In Progress', completed: false },
                { title: 'Pre-trial Conference', date: 'August 10, 2023', completed: false },
                { title: 'Hearing Scheduled', date: 'August 20, 2023', completed: false },
            ]
        },
        {
            id: 'C-2023-0789',
            title: 'Doe Estate Settlement',
            status: 'hearing_scheduled',
            progress: 70,
            filingDate: '2023-03-10',
            nextHearing: '2023-07-15',
            assignedTo: 'Atty. Jennifer Williams',
            clientName: 'Jane Doe',
            caseType: 'Probate',
            priority: 'medium',
            description: 'Estate settlement with multiple beneficiaries.',
            court: 'Probate Court',
            judge: 'Hon. Robert Chen',
            billingHours: 45.0,
            billingAmount: 13500,
            documents: 22,
            lastUpdated: '2023-06-05',
            timeline: [
                { title: 'Petition Filed', date: 'March 10, 2023', completed: true },
                { title: 'Asset Inventory', date: 'April 15, 2023', completed: true },
                { title: 'Beneficiary Notification', date: 'May 1, 2023', completed: true },
                { title: 'Hearing Scheduled', date: 'July 15, 2023', completed: false },
                { title: 'Distribution', date: 'August 1, 2023', completed: false },
            ]
        },
        {
            id: 'C-2023-0912',
            title: 'Johnson Family Law Matter',
            status: 'decision_pending',
            progress: 85,
            filingDate: '2023-01-22',
            nextHearing: null,
            assignedTo: 'Atty. Maria Rodriguez',
            clientName: 'Robert Johnson',
            caseType: 'Family Law',
            priority: 'low',
            description: 'Complex divorce settlement with child custody considerations.',
            court: 'Family Court',
            judge: 'Hon. David Martinez',
            billingHours: 62.5,
            billingAmount: 18750,
            documents: 35,
            lastUpdated: '2023-06-01',
            timeline: [
                { title: 'Petition Filed', date: 'January 22, 2023', completed: true },
                { title: 'Mediation Sessions', date: 'February-March 2023', completed: true },
                { title: 'Trial', date: 'May 15-20, 2023', completed: true },
                { title: 'Decision Pending', date: 'Expected June 30, 2023', completed: false },
                { title: 'Final Order', date: 'TBD', completed: false },
            ]
        },
        {
            id: 'C-2023-1123',
            title: 'Anderson Intellectual Property',
            status: 'filed',
            progress: 25,
            filingDate: '2023-06-01',
            nextHearing: '2023-09-10',
            assignedTo: 'Atty. Thomas Wilson',
            clientName: 'Tech Innovations LLC',
            caseType: 'Intellectual Property',
            priority: 'high',
            description: 'Patent infringement lawsuit.',
            court: 'Federal Court',
            judge: 'Hon. Patricia Brown',
            billingHours: 18.0,
            billingAmount: 5400,
            documents: 8,
            lastUpdated: '2023-06-12',
            timeline: [
                { title: 'Complaint Filed', date: 'June 1, 2023', completed: true },
                { title: 'Service of Process', date: 'In Progress', completed: false },
                { title: 'Answer Due', date: 'July 1, 2023', completed: false },
                { title: 'Initial Conference', date: 'September 10, 2023', completed: false },
            ]
        },
        {
            id: 'C-2023-1256',
            title: 'Williams Personal Injury',
            status: 'closed',
            progress: 100,
            filingDate: '2022-11-05',
            nextHearing: null,
            assignedTo: 'Atty. James Anderson',
            clientName: 'Sarah Williams',
            caseType: 'Personal Injury',
            priority: null,
            description: 'Settlement reached in personal injury claim.',
            court: 'Superior Court',
            judge: 'Hon. Elizabeth Taylor',
            billingHours: 85.0,
            billingAmount: 25500,
            documents: 42,
            lastUpdated: '2023-05-20',
            timeline: [
                { title: 'Claim Filed', date: 'November 5, 2022', completed: true },
                { title: 'Discovery Completed', date: 'February 15, 2023', completed: true },
                { title: 'Settlement Negotiations', date: 'March-April 2023', completed: true },
                { title: 'Settlement Reached', date: 'May 10, 2023', completed: true },
                { title: 'Case Closed', date: 'May 20, 2023', completed: true },
            ]
        }
    ];

    // Responsive values
    const headingSize = useBreakpointValue({ base: 'lg', md: 'xl' });
    const gridLayout = useBreakpointValue({ base: '1fr', lg: '1.5fr 1fr' });
    const paddingValues = useBreakpointValue({ base: 4, md: 6, lg: 8 });
    const selectWidth = useBreakpointValue({ base: '100%', sm: 'fit-content' });
    const buttonIconSize = useBreakpointValue({ base: '0.8rem', md: '1rem' });
    const isMobile = useBreakpointValue({ base: true, md: false });

    const [cases, setCases] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('filingDate');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCase, setSelectedCase] = useState(mockCases[0]);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
    
    // Modal controls
    const { isOpen: isDocumentsOpen, onOpen: onDocumentsOpen, onClose: onDocumentsClose } = useDisclosure();
    const { isOpen: isUpdateOpen, onOpen: onUpdateOpen, onClose: onUpdateClose } = useDisclosure();
    
    const toast = useToast();

    const statusOptions = [
        { value: 'all', label: 'All Cases' },
        ...Object.entries({
            filed: 'Filed',
            under_review: 'Under Review',
            hearing_scheduled: 'Hearing Scheduled',
            decision_pending: 'Decision Pending',
            closed: 'Closed'
        }).map(([value, label]) => ({ value, label }))
    ];

    const sortOptions = [
        { value: 'filingDate', label: 'Filing Date' },
        { value: 'nextHearing', label: 'Next Hearing' },
        { value: 'progress', label: 'Progress' },
        { value: 'priority', label: 'Priority' }
    ];

    useEffect(() => {
        // Simulate API call with mock data
        const timer = setTimeout(() => {
            setCases(mockCases);
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    // Filter and sort cases
    const filteredCases = cases.filter(caseItem => {
        if (filter !== 'all' && caseItem.status !== filter) return false;
        if (searchTerm && !caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
            !caseItem.clientName.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        return true;
    }).sort((a, b) => {
        switch (sortBy) {
            case 'filingDate':
                return new Date(b.filingDate) - new Date(a.filingDate);
            case 'nextHearing':
                if (!a.nextHearing) return 1;
                if (!b.nextHearing) return -1;
                return new Date(a.nextHearing) - new Date(b.nextHearing);
            case 'progress':
                return b.progress - a.progress;
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1, null: 0 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            default:
                return 0;
        }
    });

    const handleSelectCase = (caseItem) => {
        setSelectedCase(caseItem);
    };

    const handleUpdateStatus = () => {
        toast({
            title: 'Status Updated',
            description: 'Case status has been successfully updated.',
            status: 'success',
            duration: 3000,
            isClosable: true,
        });
        onUpdateClose();
    };

    const handleDownloadDocuments = () => {
        toast({
            title: 'Download Started',
            description: 'All case documents are being prepared for download.',
            status: 'info',
            duration: 3000,
            isClosable: true,
        });
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return format(parseISO(dateString), 'MMM dd, yyyy');
        } catch {
            return 'Invalid date';
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const getDaysUntilHearing = (dateString) => {
        if (!dateString) return null;
        const today = new Date();
        const hearingDate = new Date(dateString);
        return differenceInDays(hearingDate, today);
    };

    // Calculate statistics
    const calculateStats = () => {
        const activeCases = cases.filter(c => c.status !== 'closed').length;
        const closedCases = cases.filter(c => c.status === 'closed').length;
        const avgProgress = cases.reduce((sum, c) => sum + c.progress, 0) / cases.length;
        const upcomingHearings = cases.filter(c => c.nextHearing && getDaysUntilHearing(c.nextHearing) <= 30).length;
        
        return { activeCases, closedCases, avgProgress, upcomingHearings };
    };

    const stats = calculateStats();

    if (isLoading) {
        return (
            <Box p={paddingValues}>
                <Grid templateColumns={gridLayout} gap={6}>
                    <GridItem>
                        <Skeleton height="60px" mb={6} borderRadius="lg" />
                        <Skeleton height="120px" mb={4} borderRadius="lg" />
                        <Skeleton height="120px" borderRadius="lg" />
                    </GridItem>
                    <GridItem>
                        <Skeleton height="400px" borderRadius="lg" />
                    </GridItem>
                </Grid>
            </Box>
        );
    }

    return (
        <Box maxW="container.xl" mx="auto" p={paddingValues}>
            {/* Header with Stats */}
            <MotionBox
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                mb={8}
            >
                <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="center" mb={6}>
                    <Heading as="h1" size={headingSize} color="gray.800" fontWeight="bold">
                        <Icon as={FaChartBar} mr={3} color="blue.500" />
                        Case Progress Tracker
                    </Heading>
                    <HStack spacing={3}>
                        <Button
                            leftIcon={viewMode === 'list' ? <FaBriefcase /> : <FaBalanceScale />}
                            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                            size="sm"
                            variant="outline"
                        >
                            {viewMode === 'list' ? 'Grid View' : 'List View'}
                        </Button>
                        <Button
                            leftIcon={<FaFilter />}
                            size="sm"
                            variant="outline"
                        >
                            Advanced Filters
                        </Button>
                    </HStack>
                </Flex>

                {/* Stats Cards */}
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={8}>
                    <Card variant="outline" borderColor="blue.100">
                        <CardBody>
                            <Stat>
                                <HStack>
                                    <Avatar bg="blue.100" color="blue.600" icon={<FaBriefcase />} size="sm" />
                                    <Box>
                                        <StatLabel color="gray.600">Active Cases</StatLabel>
                                        <StatNumber color="blue.600" fontSize="2xl">{stats.activeCases}</StatNumber>
                                    </Box>
                                </HStack>
                            </Stat>
                        </CardBody>
                    </Card>
                    <Card variant="outline" borderColor="green.100">
                        <CardBody>
                            <Stat>
                                <HStack>
                                    <Avatar bg="green.100" color="green.600" icon={<FaCheckCircle />} size="sm" />
                                    <Box>
                                        <StatLabel color="gray.600">Closed Cases</StatLabel>
                                        <StatNumber color="green.600" fontSize="2xl">{stats.closedCases}</StatNumber>
                                    </Box>
                                </HStack>
                            </Stat>
                        </CardBody>
                    </Card>
                    <Card variant="outline" borderColor="orange.100">
                        <CardBody>
                            <Stat>
                                <HStack>
                                    <Avatar bg="orange.100" color="orange.600" icon={<FaRegClock />} size="sm" />
                                    <Box>
                                        <StatLabel color="gray.600">Avg Progress</StatLabel>
                                        <StatNumber color="orange.600" fontSize="2xl">{stats.avgProgress.toFixed(0)}%</StatNumber>
                                    </Box>
                                </HStack>
                            </Stat>
                        </CardBody>
                    </Card>
                    <Card variant="outline" borderColor="purple.100">
                        <CardBody>
                            <Stat>
                                <HStack>
                                    <Avatar bg="purple.100" color="purple.600" icon={<FaRegCalendarCheck />} size="sm" />
                                    <Box>
                                        <StatLabel color="gray.600">Upcoming Hearings</StatLabel>
                                        <StatNumber color="purple.600" fontSize="2xl">{stats.upcomingHearings}</StatNumber>
                                    </Box>
                                </HStack>
                            </Stat>
                        </CardBody>
                    </Card>
                </SimpleGrid>
            </MotionBox>

            <Grid templateColumns={gridLayout} gap={8}>
                {/* Case List Column */}
                <GridItem>
                    {/* Filters and Search */}
                    <Card variant="outline" mb={6}>
                        <CardBody>
                            <VStack spacing={4} align="stretch">
                                <InputGroup>
                                    <InputLeftElement pointerEvents="none">
                                        <FaSearch color="gray.300" />
                                    </InputLeftElement>
                                    <Input
                                        placeholder="Search cases by title or client name..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        size="md"
                                    />
                                </InputGroup>
                                <Flex direction={{ base: 'column', sm: 'row' }} gap={4}>
                                    <Select
                                        value={filter}
                                        onChange={(e) => setFilter(e.target.value)}
                                        flex={1}
                                        size="md"
                                    >
                                        {statusOptions.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </Select>
                                    <Select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        flex={1}
                                        size="md"
                                    >
                                        {sortOptions.map(option => (
                                            <option key={option.value} value={option.value}>
                                                Sort by: {option.label}
                                            </option>
                                        ))}
                                    </Select>
                                </Flex>
                            </VStack>
                        </CardBody>
                    </Card>

                    {/* Cases List */}
                    <Box>
                        {filteredCases.length > 0 ? (
                            <VStack spacing={4} align="stretch">
                                {filteredCases.map(caseItem => {
                                    const daysUntilHearing = getDaysUntilHearing(caseItem.nextHearing);
                                    
                                    return (
                                        <MotionBox
                                            key={caseItem.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Card
                                                cursor="pointer"
                                                transition="all 0.2s"
                                                _hover={{ transform: 'translateY(-2px)', shadow: 'lg' }}
                                                onClick={() => handleSelectCase(caseItem)}
                                                borderWidth="2px"
                                                borderColor={selectedCase?.id === caseItem.id ? 'blue.200' : 'transparent'}
                                                shadow={selectedCase?.id === caseItem.id ? 'md' : 'sm'}
                                                position="relative"
                                                overflow="hidden"
                                            >
                                                {selectedCase?.id === caseItem.id && (
                                                    <Box
                                                        position="absolute"
                                                        top={0}
                                                        left={0}
                                                        w="4px"
                                                        h="100%"
                                                        bg="blue.500"
                                                    />
                                                )}
                                                <CardBody>
                                                    <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" gap={4}>
                                                        <Box flex={1}>
                                                            <Flex align="center" gap={3} mb={2}>
                                                                <Avatar 
                                                                    size="sm" 
                                                                    name={caseItem.clientName}
                                                                    bg="blue.100"
                                                                    color="blue.600"
                                                                />
                                                                <Box>
                                                                    <Text fontWeight="bold" fontSize="md" noOfLines={1}>
                                                                        {caseItem.title}
                                                                    </Text>
                                                                    <Text fontSize="sm" color="gray.600">
                                                                        {caseItem.clientName} • {caseItem.caseType}
                                                                    </Text>
                                                                </Box>
                                                            </Flex>
                                                            <ProgressBar value={caseItem.progress} showLabel={false} />
                                                        </Box>
                                                        <VStack align={{ base: 'flex-start', md: 'flex-end' }} spacing={2}>
                                                            <CaseStatusBadge status={caseItem.status} />
                                                            <Text fontSize="xs" color="gray.500">
                                                                ID: {caseItem.id}
                                                            </Text>
                                                            {caseItem.nextHearing && daysUntilHearing !== null && daysUntilHearing <= 7 && (
                                                                <Tag size="sm" colorScheme="red" variant="subtle">
                                                                    <TagLeftIcon as={FaExclamationTriangle} />
                                                                    <TagLabel>Hearing in {daysUntilHearing} days</TagLabel>
                                                                </Tag>
                                                            )}
                                                        </VStack>
                                                    </Flex>
                                                    
                                                    <Divider my={3} />
                                                    
                                                    <SimpleGrid columns={3} spacing={4}>
                                                        <Box>
                                                            <Text fontSize="xs" color="gray.500">Filed</Text>
                                                            <Text fontSize="sm" fontWeight="medium">
                                                                {formatDate(caseItem.filingDate)}
                                                            </Text>
                                                        </Box>
                                                        <Box>
                                                            <Text fontSize="xs" color="gray.500">Next Hearing</Text>
                                                            <Text fontSize="sm" fontWeight="medium">
                                                                {caseItem.nextHearing ? formatDate(caseItem.nextHearing) : 'N/A'}
                                                            </Text>
                                                        </Box>
                                                        <Box>
                                                            <Text fontSize="xs" color="gray.500">Assigned To</Text>
                                                            <Text fontSize="sm" fontWeight="medium" noOfLines={1}>
                                                                {caseItem.assignedTo}
                                                            </Text>
                                                        </Box>
                                                    </SimpleGrid>
                                                </CardBody>
                                            </Card>
                                        </MotionBox>
                                    );
                                })}
                            </VStack>
                        ) : (
                            <Card>
                                <CardBody py={12}>
                                    <VStack spacing={4} align="center">
                                        <Icon as={FaSearch} boxSize={12} color="gray.300" />
                                        <Text color="gray.500" fontSize="lg" textAlign="center">
                                            No cases found matching your criteria
                                        </Text>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                setFilter('all');
                                                setSearchTerm('');
                                            }}
                                        >
                                            Clear Filters
                                        </Button>
                                    </VStack>
                                </CardBody>
                            </Card>
                        )}
                    </Box>
                </GridItem>

                {/* Case Detail Column */}
                <GridItem>
                    {selectedCase ? (
                        <MotionBox
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Card 
                                shadow="lg" 
                                borderWidth="1px"
                                position={{ lg: 'sticky' }}
                                top={{ lg: '1rem' }}
                            >
                                <CardHeader pb={3} borderBottomWidth="1px">
                                    <VStack spacing={3} align="stretch">
                                        <Flex justify="space-between" align="flex-start">
                                            <Box>
                                                <Text fontSize="sm" color="gray.500" fontWeight="medium">
                                                    {selectedCase.caseType}
                                                </Text>
                                                <Heading as="h2" size="lg" noOfLines={2}>
                                                    {selectedCase.title}
                                                </Heading>
                                            </Box>
                                            <CaseStatusBadge status={selectedCase.status} />
                                        </Flex>
                                        <Flex align="center" gap={3}>
                                            <Avatar 
                                                size="sm" 
                                                name={selectedCase.clientName}
                                                bg="blue.100"
                                                color="blue.600"
                                            />
                                            <Box>
                                                <Text fontWeight="medium">{selectedCase.clientName}</Text>
                                                <Text fontSize="sm" color="gray.600">Client</Text>
                                            </Box>
                                        </Flex>
                                    </VStack>
                                </CardHeader>
                                
                                <CardBody>
                                    <VStack spacing={6} align="stretch">
                                        {/* Case Info Grid */}
                                        <SimpleGrid columns={2} spacing={4}>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Case ID</Text>
                                                <Text fontSize="sm" fontWeight="medium">{selectedCase.id}</Text>
                                            </Box>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Court</Text>
                                                <Text fontSize="sm" fontWeight="medium" noOfLines={1}>
                                                    {selectedCase.court}
                                                </Text>
                                            </Box>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Filing Date</Text>
                                                <Text fontSize="sm" fontWeight="medium">
                                                    {formatDate(selectedCase.filingDate)}
                                                </Text>
                                            </Box>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Judge</Text>
                                                <Text fontSize="sm" fontWeight="medium">
                                                    {selectedCase.judge}
                                                </Text>
                                            </Box>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Next Hearing</Text>
                                                <Text fontSize="sm" fontWeight="medium">
                                                    {selectedCase.nextHearing ? formatDate(selectedCase.nextHearing) : 'N/A'}
                                                </Text>
                                            </Box>
                                            <Box>
                                                <Text fontSize="xs" color="gray.500">Assigned To</Text>
                                                <Text fontSize="sm" fontWeight="medium">
                                                    {selectedCase.assignedTo}
                                                </Text>
                                            </Box>
                                        </SimpleGrid>

                                        {/* Description */}
                                        <Box>
                                            <Text fontSize="xs" color="gray.500" mb={2}>Case Description</Text>
                                            <Text fontSize="sm" color="gray.700">
                                                {selectedCase.description}
                                            </Text>
                                        </Box>

                                        {/* Progress */}
                                        <Box>
                                            <ProgressBar value={selectedCase.progress} />
                                        </Box>

                                        {/* Quick Stats */}
                                        <SimpleGrid columns={3} spacing={4}>
                                            <Box textAlign="center" p={3} bg="blue.50" borderRadius="md">
                                                <Text fontSize="xs" color="gray.500">Documents</Text>
                                                <Text fontSize="xl" fontWeight="bold" color="blue.600">
                                                    {selectedCase.documents}
                                                </Text>
                                            </Box>
                                            <Box textAlign="center" p={3} bg="green.50" borderRadius="md">
                                                <Text fontSize="xs" color="gray.500">Billed Hours</Text>
                                                <Text fontSize="xl" fontWeight="bold" color="green.600">
                                                    {selectedCase.billingHours}
                                                </Text>
                                            </Box>
                                            <Box textAlign="center" p={3} bg="purple.50" borderRadius="md">
                                                <Text fontSize="xs" color="gray.500">Billed Amount</Text>
                                                <Text fontSize="xl" fontWeight="bold" color="purple.600">
                                                    {formatCurrency(selectedCase.billingAmount)}
                                                </Text>
                                            </Box>
                                        </SimpleGrid>

                                        {/* Timeline */}
                                        <Box>
                                            <Text fontSize="sm" fontWeight="medium" mb={3} color="gray.700">
                                                Case Timeline
                                            </Text>
                                            <Timeline events={selectedCase.timeline} />
                                        </Box>
                                    </VStack>
                                </CardBody>
                                
                                <CardFooter pt={3} borderTopWidth="1px">
                                    <HStack spacing={3} width="100%" justify="space-between">
                                        <Button
                                            leftIcon={<FaFileAlt />}
                                            colorScheme="blue"
                                            size="md"
                                            flex={1}
                                            onClick={onDocumentsOpen}
                                        >
                                            Documents ({selectedCase.documents})
                                        </Button>
                                        <Button
                                            leftIcon={<FaEdit />}
                                            variant="outline"
                                            colorScheme="blue"
                                            size="md"
                                            flex={1}
                                            onClick={onUpdateOpen}
                                        >
                                            Update
                                        </Button>
                                    </HStack>
                                </CardFooter>
                            </Card>
                        </MotionBox>
                    ) : (
                        <Card
                            variant="outline"
                            borderStyle="dashed"
                            borderColor="gray.300"
                            bg="gray.50"
                        >
                            <CardBody py={12}>
                                <VStack spacing={4} align="center">
                                    <Icon as={FaInfoCircle} boxSize={12} color="gray.400" />
                                    <Text color="gray.500" textAlign="center">
                                        Select a case from the list to view detailed information, 
                                        progress tracking, and case timeline.
                                    </Text>
                                </VStack>
                            </CardBody>
                        </Card>
                    )}
                </GridItem>
            </Grid>

            {/* Documents Modal */}
            <Modal isOpen={isDocumentsOpen} onClose={onDocumentsClose} size="xl">
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>
                        <HStack>
                            <Icon as={FaFileAlt} />
                            <Text>Case Documents - {selectedCase?.title}</Text>
                        </HStack>
                    </ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        {selectedCase && (
                            <VStack spacing={4} align="stretch">
                                <Box p={4} bg="blue.50" borderRadius="md">
                                    <HStack justify="space-between">
                                        <Text fontWeight="medium">
                                            Total Documents: {selectedCase.documents}
                                        </Text>
                                        <Button
                                            size="sm"
                                            leftIcon={<FaDownload />}
                                            colorScheme="blue"
                                            variant="outline"
                                            onClick={handleDownloadDocuments}
                                        >
                                            Download All
                                        </Button>
                                    </HStack>
                                </Box>
                                
                                <Text fontWeight="medium">Recent Documents</Text>
                                
                                <VStack spacing={3} align="stretch">
                                    <HStack p={3} bg="gray.50" borderRadius="md" justify="space-between">
                                        <HStack>
                                            <Icon as={FaFileContract} color="blue.500" />
                                            <Box>
                                                <Text fontWeight="medium">Complaint.pdf</Text>
                                                <Text fontSize="sm" color="gray.600">Filed on {formatDate(selectedCase.filingDate)}</Text>
                                            </Box>
                                        </HStack>
                                        <Button size="sm" leftIcon={<FaDownload />} variant="ghost">
                                            Download
                                        </Button>
                                    </HStack>
                                    
                                    <HStack p={3} bg="gray.50" borderRadius="md" justify="space-between">
                                        <HStack>
                                            <Icon as={FaBalanceScale} color="green.500" />
                                            <Box>
                                                <Text fontWeight="medium">Motion_to_File.pdf</Text>
                                                <Text fontSize="sm" color="gray.600">Last modified: {formatDate(selectedCase.lastUpdated)}</Text>
                                            </Box>
                                        </HStack>
                                        <Button size="sm" leftIcon={<FaDownload />} variant="ghost">
                                            Download
                                        </Button>
                                    </HStack>
                                    
                                    <HStack p={3} bg="gray.50" borderRadius="md" justify="space-between">
                                        <HStack>
                                            <Icon as={FaPaperclip} color="purple.500" />
                                            <Box>
                                                <Text fontWeight="medium">Exhibits.zip</Text>
                                                <Text fontSize="sm" color="gray.600">Contains 8 exhibit files</Text>
                                            </Box>
                                        </HStack>
                                        <Button size="sm" leftIcon={<FaDownload />} variant="ghost">
                                            Download
                                        </Button>
                                    </HStack>
                                </VStack>
                                
                                <Divider />
                                
                                <Box>
                                    <Text fontWeight="medium" mb={3}>Upload New Document</Text>
                                    <HStack>
                                        <Input type="file" variant="filled" flex={1} />
                                        <Button leftIcon={<FaUpload />} colorScheme="blue">
                                            Upload
                                        </Button>
                                    </HStack>
                                </Box>
                            </VStack>
                        )}
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="outline" mr={3} onClick={onDocumentsClose}>
                            Close
                        </Button>
                        <Button colorScheme="blue">
                            Manage Documents
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Update Status Modal */}
            <Modal isOpen={isUpdateOpen} onClose={onUpdateClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Update Case Status</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={4} align="stretch">
                            <Box>
                                <Text mb={2} fontWeight="medium">Case</Text>
                                <Text>{selectedCase?.title}</Text>
                            </Box>
                            
                            <Box>
                                <Text mb={2} fontWeight="medium">Current Status</Text>
                                <CaseStatusBadge status={selectedCase?.status} />
                            </Box>
                            
                            <Box>
                                <Text mb={2} fontWeight="medium">New Status</Text>
                                <Select>
                                    <option value="filed">Filed</option>
                                    <option value="under_review">Under Review</option>
                                    <option value="hearing_scheduled">Hearing Scheduled</option>
                                    <option value="decision_pending">Decision Pending</option>
                                    <option value="closed">Closed</option>
                                </Select>
                            </Box>
                            
                            <Box>
                                <Text mb={2} fontWeight="medium">Progress Percentage</Text>
                                <Input type="number" min="0" max="100" defaultValue={selectedCase?.progress} />
                            </Box>
                            
                            <Box>
                                <Text mb={2} fontWeight="medium">Next Hearing Date (Optional)</Text>
                                <Input type="date" />
                            </Box>
                            
                            <Box>
                                <Text mb={2} fontWeight="medium">Notes</Text>
                                <Input as="textarea" rows={3} placeholder="Add any notes about this status update..." />
                            </Box>
                        </VStack>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="outline" mr={3} onClick={onUpdateClose}>
                            Cancel
                        </Button>
                        <Button colorScheme="blue" onClick={handleUpdateStatus}>
                            Update Status
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
};

export default CaseProgress;