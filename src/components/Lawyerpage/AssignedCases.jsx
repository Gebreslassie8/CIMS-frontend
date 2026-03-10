import { useState, useEffect } from 'react';
import {
  Box, Flex, Heading, Text, Table, Thead, Tbody, Tr, Th, Td,
  Badge, Select, Input, InputGroup, InputLeftElement,
  useDisclosure, useToast, useBreakpointValue,
  Menu, MenuButton, MenuList, MenuItem, IconButton,
  Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalCloseButton, ModalBody, ModalFooter,
  Button, Stack, HStack, VStack, Tooltip,
  Icon, Drawer, DrawerOverlay, DrawerContent,
  DrawerHeader, DrawerBody, DrawerFooter,
  Stat, StatLabel, StatNumber, StatGroup,
  Progress, SimpleGrid, Link, Divider,
  Card, CardHeader, CardBody, CardFooter,
  Grid, GridItem,
  Avatar,
  Tag,
  TagLabel,
  TagLeftIcon
} from '@chakra-ui/react';
import { 
  FaSearch, FaFilter, FaEllipsisV, FaCalendarAlt,
  FaUserTie, FaBalanceScale, FaSortAmountDown, FaInfoCircle,
  FaFileAlt, FaEdit, FaTrash, FaClock,
  FaExclamationTriangle, FaCheckCircle, FaCalendarCheck,
  FaDownload, FaEnvelope, FaPhoneAlt,
  FaMapMarkerAlt, FaCalendarTimes, FaHistory, FaChartBar,
  FaTable, FaUpload, FaChevronLeft, FaChevronRight,
  FaUser, FaBriefcase, FaDollarSign, FaChartLine
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import { format, parseISO, isToday, isTomorrow, isPast } from 'date-fns';

// Fix motion deprecation warning
const MotionBox = motion.create(Box);

const AssignedCases = () => {
  // Responsive values
  const isMobile = useBreakpointValue({ base: true, md: false });
  const tableSize = useBreakpointValue({ base: 'sm', md: 'md' });
  const badgeSize = useBreakpointValue({ base: 'sm', md: 'md' });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Mock data with more details
  const mockCases = [
    {
      id: 'C-2023-0456',
      caseNumber: '2023-CV-1001',
      clientName: 'Acme Corporation',
      clientEmail: 'contact@acmecorp.com',
      clientPhone: '(555) 123-4567',
      clientAddress: '123 Business Ave, New York, NY',
      caseType: 'Commercial Litigation',
      status: 'active',
      assignedDate: '2023-05-15',
      nextCourtDate: '2023-11-20',
      lastActionDate: '2023-10-15',
      priority: 'high',
      description: 'Breach of contract dispute with vendor',
      judge: 'Hon. Sarah Johnson',
      courtroom: 'Courtroom 5A',
      documents: ['Complaint.pdf', 'Motion_to_Dismiss.pdf', 'Exhibit_A.pdf'],
      taskProgress: 75,
      notes: 'Discovery phase completed. Preparing for pre-trial conference.',
      billingHours: 45.5,
      billingAmount: 12500.00,
      clientAvatarColor: 'blue'
    },
    {
      id: 'C-2023-0789',
      caseNumber: '2023-FL-2045',
      clientName: 'Jane Doe',
      clientEmail: 'jane.doe@email.com',
      clientPhone: '(555) 987-6543',
      clientAddress: '456 Maple St, Los Angeles, CA',
      caseType: 'Family Law',
      status: 'active',
      assignedDate: '2023-06-10',
      nextCourtDate: '2023-12-05',
      lastActionDate: '2023-11-10',
      priority: 'medium',
      description: 'Divorce settlement and child custody',
      judge: 'Hon. Michael Chen',
      courtroom: 'Family Court 3B',
      documents: ['Petition_for_Divorce.pdf', 'Parenting_Plan.pdf'],
      taskProgress: 60,
      notes: 'Mediation scheduled for next week.',
      billingHours: 32.0,
      billingAmount: 8500.00,
      clientAvatarColor: 'purple'
    },
    {
      id: 'C-2023-0912',
      caseNumber: '2023-PR-3012',
      clientName: 'Estate of Robert Johnson',
      clientEmail: 'executor@johnsonestate.com',
      clientPhone: '(555) 456-7890',
      clientAddress: '789 Oak Rd, Chicago, IL',
      caseType: 'Probate',
      status: 'pending',
      assignedDate: '2023-07-22',
      nextCourtDate: '',
      lastActionDate: '2023-09-15',
      priority: 'low',
      description: 'Will probate and asset distribution',
      judge: 'Hon. Patricia Williams',
      courtroom: 'Probate Court 2A',
      documents: ['Will.pdf', 'Inventory_of_Assets.pdf'],
      taskProgress: 40,
      notes: 'Waiting for asset appraisal reports.',
      billingHours: 18.5,
      billingAmount: 4800.00,
      clientAvatarColor: 'green'
    },
    {
      id: 'C-2022-1123',
      caseNumber: '2022-CR-4015',
      clientName: 'State of California',
      clientEmail: 'da.county@ca.gov',
      clientPhone: '(555) 555-1212',
      clientAddress: 'Courthouse, Sacramento, CA',
      caseType: 'Criminal Defense',
      status: 'closed',
      assignedDate: '2022-11-05',
      nextCourtDate: '',
      lastActionDate: '2023-03-20',
      priority: '',
      description: 'Felony assault defense',
      judge: 'Hon. David Martinez',
      courtroom: 'Criminal Division 7C',
      documents: ['Indictment.pdf', 'Motion_to_Suppress.pdf', 'Plea_Agreement.pdf'],
      taskProgress: 100,
      notes: 'Case resolved with plea bargain.',
      billingHours: 85.0,
      billingAmount: 25500.00,
      clientAvatarColor: 'red'
    },
    {
      id: 'C-2023-1124',
      caseNumber: '2023-CV-2048',
      clientName: 'TechStart Inc.',
      clientEmail: 'legal@techstart.com',
      clientPhone: '(555) 234-5678',
      clientAddress: '456 Tech Blvd, San Francisco, CA',
      caseType: 'Intellectual Property',
      status: 'active',
      assignedDate: '2023-08-15',
      nextCourtDate: '2024-01-15',
      lastActionDate: '2023-11-01',
      priority: 'high',
      description: 'Patent infringement lawsuit',
      judge: 'Hon. Jennifer Lee',
      courtroom: 'Courtroom 9B',
      documents: ['Complaint.pdf', 'Patent_Docs.pdf', 'Expert_Report.pdf'],
      taskProgress: 85,
      notes: 'Expert depositions completed. Trial preparation in progress.',
      billingHours: 62.5,
      billingAmount: 18750.00,
      clientAvatarColor: 'teal'
    },
    {
      id: 'C-2023-1256',
      caseNumber: '2023-LL-3090',
      clientName: 'Smith & Associates',
      clientEmail: 'contact@smithlaw.com',
      clientPhone: '(555) 345-6789',
      clientAddress: '789 Corporate Dr, Boston, MA',
      caseType: 'Labor Law',
      status: 'pending',
      assignedDate: '2023-09-10',
      nextCourtDate: '2024-02-20',
      lastActionDate: '2023-10-30',
      priority: 'medium',
      description: 'Wrongful termination lawsuit',
      judge: 'Hon. Robert Thompson',
      courtroom: 'Courtroom 4C',
      documents: ['Complaint.pdf', 'Employee_Records.pdf'],
      taskProgress: 55,
      notes: 'Discovery phase ongoing. Settlement negotiations pending.',
      billingHours: 28.0,
      billingAmount: 8400.00,
      clientAvatarColor: 'orange'
    },
    {
      id: 'C-2023-1387',
      caseNumber: '2023-PR-4150',
      clientName: 'Anderson Family Trust',
      clientEmail: 'trustee@andersonfamily.com',
      clientPhone: '(555) 456-7890',
      clientAddress: '1010 Trust Ave, Miami, FL',
      caseType: 'Estate Planning',
      status: 'active',
      assignedDate: '2023-10-05',
      nextCourtDate: '2024-03-10',
      lastActionDate: '2023-11-20',
      priority: 'low',
      description: 'Trust administration and asset distribution',
      judge: 'Hon. Linda Garcia',
      courtroom: 'Probate Court 1A',
      documents: ['Trust_Agreement.pdf', 'Asset_Inventory.pdf'],
      taskProgress: 70,
      notes: 'Finalizing beneficiary distributions.',
      billingHours: 22.5,
      billingAmount: 6750.00,
      clientAvatarColor: 'pink'
    },
    {
      id: 'C-2023-1498',
      caseNumber: '2023-CR-5200',
      clientName: 'John Smith',
      clientEmail: 'john.smith@email.com',
      clientPhone: '(555) 567-8901',
      clientAddress: '222 Maple St, Dallas, TX',
      caseType: 'Criminal Defense',
      status: 'active',
      assignedDate: '2023-11-01',
      nextCourtDate: '2024-04-05',
      lastActionDate: '2023-11-25',
      priority: 'high',
      description: 'White-collar crime defense',
      judge: 'Hon. William Brown',
      courtroom: 'Criminal Division 6D',
      documents: ['Indictment.pdf', 'Motion_for_Dismissal.pdf'],
      taskProgress: 45,
      notes: 'Pre-trial motions filed. Awaiting hearing date.',
      billingHours: 40.0,
      billingAmount: 12000.00,
      clientAvatarColor: 'cyan'
    },
    {
      id: 'C-2023-1509',
      caseNumber: '2023-FL-6250',
      clientName: 'Michael Johnson',
      clientEmail: 'm.johnson@email.com',
      clientPhone: '(555) 678-9012',
      clientAddress: '333 Oak Ave, Seattle, WA',
      caseType: 'Family Law',
      status: 'pending',
      assignedDate: '2023-11-15',
      nextCourtDate: '2024-05-12',
      lastActionDate: '2023-12-01',
      priority: 'medium',
      description: 'Child support modification',
      judge: 'Hon. Susan Miller',
      courtroom: 'Family Court 2B',
      documents: ['Modification_Petition.pdf', 'Financial_Statements.pdf'],
      taskProgress: 30,
      notes: 'Gathering financial documentation.',
      billingHours: 15.0,
      billingAmount: 4500.00,
      clientAvatarColor: 'blue'
    },
    {
      id: 'C-2023-1610',
      caseNumber: '2023-CV-7300',
      clientName: 'Global Enterprises',
      clientEmail: 'legal@globalent.com',
      clientPhone: '(555) 789-0123',
      clientAddress: '444 Corporate Plaza, Chicago, IL',
      caseType: 'Contract Dispute',
      status: 'active',
      assignedDate: '2023-12-01',
      nextCourtDate: '2024-06-18',
      lastActionDate: '2023-12-10',
      priority: 'medium',
      description: 'Breach of service agreement',
      judge: 'Hon. Thomas Wilson',
      courtroom: 'Courtroom 8A',
      documents: ['Contract.pdf', 'Demand_Letter.pdf'],
      taskProgress: 25,
      notes: 'Initial negotiations underway.',
      billingHours: 12.5,
      billingAmount: 3750.00,
      clientAvatarColor: 'gray'
    }
  ];

  // State
  const [cases, setCases] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'assignedDate', direction: 'desc' });
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    caseType: '',
    priority: ''
  });
  const [selectedCase, setSelectedCase] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card'
  
  // Modal controls
  const { isOpen: isFilterOpen, onOpen: onFilterOpen, onClose: onFilterClose } = useDisclosure();
  const { isOpen: isDetailsOpen, onOpen: onDetailsOpen, onClose: onDetailsClose } = useDisclosure();
  const { isOpen: isCalendarOpen, onOpen: onCalendarOpen, onClose: onCalendarClose } = useDisclosure();
  const { isOpen: isDocumentsOpen, onOpen: onDocumentsOpen, onClose: onDocumentsClose } = useDisclosure();
  
  const toast = useToast();

  // Load mock data
  useEffect(() => {
    setCases(mockCases);
    setFilteredCases(mockCases);
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    let results = [...cases];
    
    // Apply filters
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      results = results.filter(c => 
        c.caseNumber.toLowerCase().includes(searchTerm) ||
        c.clientName.toLowerCase().includes(searchTerm) ||
        c.description.toLowerCase().includes(searchTerm)
      );
    }

    if (filters.status) {
      results = results.filter(c => c.status === filters.status);
    }

    if (filters.caseType) {
      results = results.filter(c => c.caseType === filters.caseType);
    }

    if (filters.priority) {
      results = results.filter(c => c.priority === filters.priority);
    }

    // Apply sorting
    if (sortConfig.key) {
      results.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (aVal < bVal) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    setFilteredCases(results);
    setCurrentPage(1); // Reset to first page when filters change
  }, [cases, filters, sortConfig]);

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCases.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCases.length / itemsPerPage);

  // Pagination handlers
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Action handlers
  const handleViewDetails = (caseItem) => {
    setSelectedCase(caseItem);
    onDetailsOpen();
  };

  const handleViewCalendar = (caseItem) => {
    setSelectedCase(caseItem);
    onCalendarOpen();
  };

  const handleViewDocuments = (caseItem) => {
    setSelectedCase(caseItem);
    onDocumentsOpen();
  };

  const handleEditCase = (caseItem) => {
    setSelectedCase(caseItem);
    toast({
      title: 'Edit Mode',
      description: `Editing case ${caseItem.caseNumber}`,
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleDeleteCase = (caseId) => {
    toast({
      title: 'Case Archived',
      description: 'Case has been moved to archives',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleDownloadDocuments = (caseItem) => {
    toast({
      title: 'Download Started',
      description: `Downloading documents for ${caseItem.caseNumber}`,
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleSendReminder = (caseItem) => {
    toast({
      title: 'Reminder Sent',
      description: `Reminder sent to ${caseItem.clientName}`,
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const handleCallClient = (phoneNumber) => {
    toast({
      title: 'Calling Client',
      description: `Dialing ${phoneNumber}`,
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'blue';
      case 'pending': return 'orange';
      case 'closed': return 'green';
      default: return 'gray';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'gray';
    }
  };

  const getDateStatus = (dateString) => {
    if (!dateString) return { color: 'gray', text: 'No date set' };
    
    try {
      const date = parseISO(dateString);
      
      if (isPast(date)) {
        return { color: 'red', text: 'Overdue', icon: FaCalendarTimes };
      }
      if (isToday(date)) {
        return { color: 'orange', text: 'Today', icon: FaExclamationTriangle };
      }
      if (isTomorrow(date)) {
        return { color: 'yellow', text: 'Tomorrow', icon: FaClock };
      }
      return { color: 'green', text: 'Upcoming', icon: FaCalendarCheck };
    } catch {
      return { color: 'gray', text: 'Invalid date' };
    }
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

  const resetFilters = () => {
    setFilters({
      search: '',
      status: '',
      caseType: '',
      priority: ''
    });
    onFilterClose();
  };

  // Calculate statistics
  const calculateStats = () => {
    const activeCases = cases.filter(c => c.status === 'active').length;
    const pendingCases = cases.filter(c => c.status === 'pending').length;
    const closedCases = cases.filter(c => c.status === 'closed').length;
    const totalBilling = cases.reduce((sum, c) => sum + c.billingAmount, 0);
    const avgProgress = cases.reduce((sum, c) => sum + c.taskProgress, 0) / cases.length;
    
    return { activeCases, pendingCases, closedCases, totalBilling, avgProgress };
  };

  const stats = calculateStats();

  // Render card view
  const renderCardView = () => (
    <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={6}>
      {currentItems.map((caseItem) => {
        const dateStatus = getDateStatus(caseItem.nextCourtDate);
        const DateStatusIcon = dateStatus.icon;
        
        return (
          <MotionBox
            key={caseItem.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card 
              borderWidth="1px" 
              borderColor="gray.200" 
              borderRadius="lg"
              boxShadow="sm"
              height="100%"
              _hover={{ boxShadow: 'md', transform: 'translateY(-2px)' }}
              transition="all 0.2s"
            >
              <CardHeader pb={3}>
                <Flex justify="space-between" align="flex-start">
                  <Box>
                    <HStack spacing={3} mb={2}>
                      <Avatar 
                        size="sm" 
                        bg={`${caseItem.clientAvatarColor}.500`}
                        name={caseItem.clientName}
                        icon={<FaUser fontSize="1rem" />}
                      />
                      <Box>
                        <Text fontWeight="bold" fontSize="md" noOfLines={1}>
                          {caseItem.clientName}
                        </Text>
                        <Text fontSize="sm" color="gray.600" noOfLines={1}>
                          {caseItem.caseNumber}
                        </Text>
                      </Box>
                    </HStack>
                    <Badge 
                      colorScheme={getStatusColor(caseItem.status)}
                      size="sm"
                      variant="subtle"
                      borderRadius="full"
                      px={3}
                    >
                      {caseItem.status.toUpperCase()}
                    </Badge>
                  </Box>
                  <Menu>
                    <MenuButton
                      as={IconButton}
                      icon={<FaEllipsisV />}
                      size="sm"
                      variant="ghost"
                      aria-label="More actions"
                    />
                    <MenuList>
                      <MenuItem icon={<FaInfoCircle />} onClick={() => handleViewDetails(caseItem)}>
                        View Details
                      </MenuItem>
                      <MenuItem icon={<FaCalendarAlt />} onClick={() => handleViewCalendar(caseItem)}>
                        View Calendar
                      </MenuItem>
                      <MenuItem icon={<FaBalanceScale />} onClick={() => handleViewDocuments(caseItem)}>
                        Case Documents
                      </MenuItem>
                      <MenuItem icon={<FaEdit />} onClick={() => handleEditCase(caseItem)}>
                        Edit Case
                      </MenuItem>
                      <Divider />
                      <MenuItem 
                        icon={<FaTrash />} 
                        onClick={() => handleDeleteCase(caseItem.id)}
                        color="red.500"
                      >
                        Archive Case
                      </MenuItem>
                    </MenuList>
                  </Menu>
                </Flex>
              </CardHeader>
              
              <CardBody pt={0}>
                <VStack align="stretch" spacing={3}>
                  <Box>
                    <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
                      Case Type
                    </Text>
                    <Text fontSize="md" noOfLines={1}>
                      {caseItem.caseType}
                    </Text>
                  </Box>
                  
                  <Box>
                    <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
                      Next Court Date
                    </Text>
                    <HStack>
                      {DateStatusIcon && <Icon as={DateStatusIcon} color={`${dateStatus.color}.500`} size="sm" />}
                      <Text fontSize="sm" color={`${dateStatus.color}.600`}>
                        {formatDate(caseItem.nextCourtDate)}
                      </Text>
                    </HStack>
                  </Box>
                  
                  <Box>
                    <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
                      Progress
                    </Text>
                    <VStack spacing={1} align="start">
                      <Progress 
                        value={caseItem.taskProgress} 
                        size="sm" 
                        width="100%"
                        borderRadius="full"
                        colorScheme={
                          caseItem.taskProgress > 80 ? "green" : 
                          caseItem.taskProgress > 50 ? "blue" : "orange"
                        }
                      />
                      <Text fontSize="sm" color="gray.600">
                        {caseItem.taskProgress}% Complete
                      </Text>
                    </VStack>
                  </Box>
                  
                  <Box>
                    <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
                      Billing
                    </Text>
                    <Text fontSize="sm">
                      {caseItem.billingHours} hours • {formatCurrency(caseItem.billingAmount)}
                    </Text>
                  </Box>
                </VStack>
              </CardBody>
              
              <CardFooter pt={0}>
                <HStack spacing={3} width="100%">
                  <Button
                    size="sm"
                    variant="outline"
                    colorScheme="blue"
                    flex={1}
                    leftIcon={<FaInfoCircle />}
                    onClick={() => handleViewDetails(caseItem)}
                  >
                    Details
                  </Button>
                  <Button
                    size="sm"
                    variant="solid"
                    colorScheme="blue"
                    flex={1}
                    leftIcon={<FaEdit />}
                    onClick={() => handleEditCase(caseItem)}
                  >
                    Edit
                  </Button>
                </HStack>
              </CardFooter>
            </Card>
          </MotionBox>
        );
      })}
    </Grid>
  );

  // Render table view
  const renderTableView = () => (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" boxShadow="sm">
      <Table variant="striped" size={tableSize}>
        <Thead bg="gray.50">
          <Tr>
            <Th>
              <Flex align="center" cursor="pointer" onClick={() => handleSort('caseNumber')}>
                Case Number
                <FaSortAmountDown style={{ marginLeft: '8px' }} />
              </Flex>
            </Th>
            <Th>Client Name</Th>
            <Th>Case Type</Th>
            <Th>
              <Flex align="center" cursor="pointer" onClick={() => handleSort('status')}>
                Status
                <FaSortAmountDown style={{ marginLeft: '8px' }} />
              </Flex>
            </Th>
            {!isMobile && (
              <>
                <Th>Next Court Date</Th>
                <Th>Progress</Th>
                <Th>Billing</Th>
              </>
            )}
            <Th width="100px">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {currentItems.length > 0 ? (
            currentItems.map((caseItem) => {
              const dateStatus = getDateStatus(caseItem.nextCourtDate);
              const DateStatusIcon = dateStatus.icon;
              
              return (
                <Tr key={caseItem.id} _hover={{ bg: 'gray.50' }}>
                  <Td fontWeight="medium">
                    <Text>{caseItem.caseNumber}</Text>
                    {caseItem.priority === 'high' && (
                      <Icon as={FaExclamationTriangle} color="red.500" mt={1} size="xs" />
                    )}
                  </Td>
                  <Td>
                    <HStack>
                      <Avatar 
                        size="xs" 
                        bg={`${caseItem.clientAvatarColor}.500`}
                        name={caseItem.clientName}
                        icon={<FaUser fontSize="0.6rem" />}
                      />
                      <Box>
                        <Text fontWeight="medium">{caseItem.clientName}</Text>
                        <Text fontSize="sm" color="gray.600">{caseItem.clientPhone}</Text>
                      </Box>
                    </HStack>
                  </Td>
                  <Td>{caseItem.caseType}</Td>
                  <Td>
                    <VStack align="start" spacing={1}>
                      <Badge 
                        colorScheme={getStatusColor(caseItem.status)}
                        size={badgeSize}
                        variant="subtle"
                      >
                        {caseItem.status}
                      </Badge>
                      {caseItem.priority && (
                        <Badge
                          colorScheme={getPriorityColor(caseItem.priority)}
                          size={badgeSize}
                          variant="solid"
                        >
                          {caseItem.priority}
                        </Badge>
                      )}
                    </VStack>
                  </Td>
                  {!isMobile && (
                    <>
                      <Td>
                        <HStack>
                          {DateStatusIcon && <Icon as={DateStatusIcon} color={`${dateStatus.color}.500`} />}
                          <Text color={`${dateStatus.color}.600`}>
                            {formatDate(caseItem.nextCourtDate)}
                          </Text>
                        </HStack>
                      </Td>
                      <Td>
                        <VStack spacing={1} align="start">
                          <Progress 
                            value={caseItem.taskProgress} 
                            size="sm" 
                            width="100px"
                            colorScheme={
                              caseItem.taskProgress > 80 ? "green" : 
                              caseItem.taskProgress > 50 ? "blue" : "orange"
                            }
                          />
                          <Text fontSize="sm" color="gray.600">
                            {caseItem.taskProgress}%
                          </Text>
                        </VStack>
                      </Td>
                      <Td>
                        <Text fontSize="sm" color="gray.700">
                          {formatCurrency(caseItem.billingAmount)}
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {caseItem.billingHours} hours
                        </Text>
                      </Td>
                    </>
                  )}
                  <Td>
                    <HStack spacing={2}>
                      <Tooltip label="View Details">
                        <IconButton
                          icon={<FaInfoCircle />}
                          size="sm"
                          variant="ghost"
                          colorScheme="blue"
                          onClick={() => handleViewDetails(caseItem)}
                          aria-label="View case details"
                        />
                      </Tooltip>
                      <Menu>
                        <MenuButton
                          as={IconButton}
                          icon={<FaEllipsisV />}
                          size="sm"
                          variant="ghost"
                          aria-label="More actions"
                        />
                        <MenuList>
                          <MenuItem icon={<FaCalendarAlt />} onClick={() => handleViewCalendar(caseItem)}>
                            View Calendar
                          </MenuItem>
                          <MenuItem icon={<FaBalanceScale />} onClick={() => handleViewDocuments(caseItem)}>
                            Case Documents
                          </MenuItem>
                          <MenuItem icon={<FaEdit />} onClick={() => handleEditCase(caseItem)}>
                            Edit Case
                          </MenuItem>
                          <MenuItem icon={<FaDownload />} onClick={() => handleDownloadDocuments(caseItem)}>
                            Download Documents
                          </MenuItem>
                          <MenuItem icon={<FaEnvelope />} onClick={() => handleSendReminder(caseItem)}>
                            Send Reminder
                          </MenuItem>
                          <Divider />
                          <MenuItem 
                            icon={<FaTrash />} 
                            onClick={() => handleDeleteCase(caseItem.id)}
                            color="red.500"
                          >
                            Archive Case
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </HStack>
                  </Td>
                </Tr>
              );
            })
          ) : (
            <Tr>
              <Td colSpan={isMobile ? 5 : 8} textAlign="center" py={12}>
                <VStack spacing={3}>
                  <Icon as={FaSearch} boxSize={10} color="gray.400" />
                  <Text color="gray.500" fontSize="lg">No cases found matching your filters</Text>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={resetFilters}
                    leftIcon={<FaFilter />}
                  >
                    Clear All Filters
                  </Button>
                </VStack>
              </Td>
            </Tr>
          )}
        </Tbody>
      </Table>
    </Box>
  );

  return (
    <Box maxW="container.xl" mx="auto" p={{ base: 3, md: 4 }}>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading as="h2" size="lg">
          <Icon as={FaUserTie} mr={3} />
          My Assigned Cases
        </Heading>
        
        <HStack spacing={3}>
          <Button
            leftIcon={<FaFilter />}
            onClick={onFilterOpen}
            size="sm"
            variant="outline"
          >
            Filters
          </Button>
          <Button
            leftIcon={viewMode === 'table' ? <FaBriefcase /> : <FaTable />}
            onClick={() => setViewMode(viewMode === 'table' ? 'card' : 'table')}
            size="sm"
            variant="outline"
          >
            {viewMode === 'table' ? 'Card View' : 'Table View'}
          </Button>
        </HStack>
      </Flex>

      {/* Quick Stats Bar */}
      <MotionBox
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        mb={6}
      >
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
          <Card variant="outline" borderColor="blue.100">
            <CardBody>
              <Stat>
                <HStack>
                  <Icon as={FaUser} color="blue.500" />
                  <Box>
                    <StatLabel>Active Cases</StatLabel>
                    <StatNumber color="blue.600">{stats.activeCases}</StatNumber>
                  </Box>
                </HStack>
              </Stat>
            </CardBody>
          </Card>
          <Card variant="outline" borderColor="orange.100">
            <CardBody>
              <Stat>
                <HStack>
                  <Icon as={FaClock} color="orange.500" />
                  <Box>
                    <StatLabel>Pending Cases</StatLabel>
                    <StatNumber color="orange.600">{stats.pendingCases}</StatNumber>
                  </Box>
                </HStack>
              </Stat>
            </CardBody>
          </Card>
          <Card variant="outline" borderColor="green.100">
            <CardBody>
              <Stat>
                <HStack>
                  <Icon as={FaDollarSign} color="green.500" />
                  <Box>
                    <StatLabel>Total Billing</StatLabel>
                    <StatNumber color="green.600">{formatCurrency(stats.totalBilling)}</StatNumber>
                  </Box>
                </HStack>
              </Stat>
            </CardBody>
          </Card>
          <Card variant="outline" borderColor="purple.100">
            <CardBody>
              <Stat>
                <HStack>
                  <Icon as={FaChartLine} color="purple.500" />
                  <Box>
                    <StatLabel>Avg. Progress</StatLabel>
                    <StatNumber color="purple.600">{stats.avgProgress.toFixed(1)}%</StatNumber>
                  </Box>
                </HStack>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>
      </MotionBox>

      {/* Search and Quick Filters */}
      <Flex direction={{ base: 'column', md: 'row' }} gap={4} mb={6}>
        <InputGroup maxW={{ md: '400px' }}>
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray.300" />
          </InputLeftElement>
          <Input
            placeholder="Search cases by number, client name, or description..."
            value={filters.search}
            onChange={(e) => setFilters({...filters, search: e.target.value})}
            size="md"
          />
        </InputGroup>
        
        <HStack spacing={3} flexWrap="wrap">
          <Select
            placeholder="All Statuses"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
            width={{ base: '100%', md: '180px' }}
            size="sm"
          >
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="closed">Closed</option>
          </Select>
          
          <Select
            placeholder="All Types"
            value={filters.caseType}
            onChange={(e) => setFilters({...filters, caseType: e.target.value})}
            width={{ base: '100%', md: '180px' }}
            size="sm"
          >
            <option value="Commercial Litigation">Commercial Litigation</option>
            <option value="Family Law">Family Law</option>
            <option value="Probate">Probate</option>
            <option value="Criminal Defense">Criminal Defense</option>
            <option value="Intellectual Property">Intellectual Property</option>
            <option value="Labor Law">Labor Law</option>
            <option value="Estate Planning">Estate Planning</option>
            <option value="Contract Dispute">Contract Dispute</option>
          </Select>
        </HStack>
      </Flex>

      {/* Cases Display */}
      <MotionBox
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {viewMode === 'table' ? renderTableView() : renderCardView()}
      </MotionBox>

      {/* Pagination */}
      {filteredCases.length > 0 && (
        <Flex justify="space-between" align="center" mt={6}>
          <Box>
            <Text color="gray.600" fontSize="sm">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredCases.length)} of {filteredCases.length} cases
            </Text>
          </Box>
          
          <HStack spacing={2}>
            <Select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              size="sm"
              width="120px"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </Select>
            
            <HStack spacing={1}>
              <Button
                size="sm"
                variant="outline"
                onClick={handlePrevPage}
                isDisabled={currentPage === 1}
                leftIcon={<FaChevronLeft />}
              >
                Previous
              </Button>
              
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <Button
                    key={pageNum}
                    size="sm"
                    variant={currentPage === pageNum ? "solid" : "outline"}
                    colorScheme={currentPage === pageNum ? "blue" : "gray"}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
              
              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <Text color="gray.500">...</Text>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePageChange(totalPages)}
                  >
                    {totalPages}
                  </Button>
                </>
              )}
              
              <Button
                size="sm"
                variant="outline"
                onClick={handleNextPage}
                isDisabled={currentPage === totalPages}
                rightIcon={<FaChevronRight />}
              >
                Next
              </Button>
            </HStack>
          </HStack>
        </Flex>
      )}

      {/* Case Details Modal */}
      <Modal isOpen={isDetailsOpen} onClose={onDetailsClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <Icon as={FaInfoCircle} />
              <Text>Case Details: {selectedCase?.caseNumber}</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedCase && (
              <VStack spacing={6} align="stretch">
                <Box>
                  <Text fontWeight="bold" mb={2}>Case Information</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Client</Text>
                      <Text fontWeight="medium">{selectedCase.clientName}</Text>
                      <Text fontSize="sm">{selectedCase.clientEmail}</Text>
                      <Text fontSize="sm">{selectedCase.clientPhone}</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Case Type</Text>
                      <Text fontWeight="medium">{selectedCase.caseType}</Text>
                      <Text fontSize="sm">Judge: {selectedCase.judge}</Text>
                      <Text fontSize="sm">Courtroom: {selectedCase.courtroom}</Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Case Description</Text>
                  <Text>{selectedCase.description}</Text>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Case Status & Progress</Text>
                  <HStack justify="space-between" mb={2}>
                    <Badge colorScheme={getStatusColor(selectedCase.status)} size="lg">
                      {selectedCase.status.toUpperCase()}
                    </Badge>
                    <Text fontWeight="medium">{selectedCase.taskProgress}% Complete</Text>
                  </HStack>
                  <Progress 
                    value={selectedCase.taskProgress} 
                    size="lg" 
                    colorScheme="blue"
                    borderRadius="full"
                  />
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Dates</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Assigned Date</Text>
                      <Text>{formatDate(selectedCase.assignedDate)}</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Next Court Date</Text>
                      <HStack>
                        <Icon as={FaCalendarAlt} />
                        <Text color={getDateStatus(selectedCase.nextCourtDate).color + '.600'}>
                          {formatDate(selectedCase.nextCourtDate)}
                        </Text>
                      </HStack>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Last Action</Text>
                      <Text>{formatDate(selectedCase.lastActionDate)}</Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Billing Information</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Billed Hours</Text>
                      <Text fontWeight="medium">{selectedCase.billingHours} hours</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Billed Amount</Text>
                      <Text fontWeight="medium" color="green.600">
                        {formatCurrency(selectedCase.billingAmount)}
                      </Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Notes</Text>
                  <Text color="gray.600">{selectedCase.notes}</Text>
                </Box>
              </VStack>
            )}
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button leftIcon={<FaPhoneAlt />} onClick={() => handleCallClient(selectedCase?.clientPhone)}>
                Call Client
              </Button>
              <Button leftIcon={<FaEdit />} colorScheme="blue" onClick={() => handleEditCase(selectedCase)}>
                Edit Case
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Documents Drawer */}
      <Drawer isOpen={isDocumentsOpen} placement="right" onClose={onDocumentsClose} size="md">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <HStack>
              <Icon as={FaBalanceScale} />
              <Text>Documents: {selectedCase?.caseNumber}</Text>
            </HStack>
          </DrawerHeader>
          <DrawerBody>
            {selectedCase && (
              <VStack spacing={4} align="stretch">
                <Text fontWeight="bold" mb={2}>Available Documents</Text>
                {selectedCase.documents.map((doc, index) => (
                  <Box 
                    key={index} 
                    p={3} 
                    borderWidth="1px" 
                    borderRadius="md"
                    _hover={{ bg: 'gray.50' }}
                  >
                    <HStack justify="space-between">
                      <HStack>
                        <Icon as={FaFileAlt} color="blue.500" />
                        <Text>{doc}</Text>
                      </HStack>
                      <Button size="sm" leftIcon={<FaDownload />} variant="ghost">
                        Download
                      </Button>
                    </HStack>
                  </Box>
                ))}
                
                <Divider />
                
                <Box>
                  <Text fontWeight="bold" mb={2}>Upload New Document</Text>
                  <Input type="file" variant="filled" />
                  <Button mt={3} colorScheme="blue" leftIcon={<FaUpload />} size="sm">
                    Upload
                  </Button>
                </Box>
              </VStack>
            )}
          </DrawerBody>
          <DrawerFooter>
            <Button variant="outline" mr={3} onClick={onDocumentsClose}>
              Close
            </Button>
            <Button colorScheme="blue" leftIcon={<FaDownload />}>
              Download All
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Calendar Drawer */}
      <Drawer isOpen={isCalendarOpen} placement="right" onClose={onCalendarClose} size="md">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader>
            <HStack>
              <Icon as={FaCalendarAlt} />
              <Text>Calendar: {selectedCase?.caseNumber}</Text>
            </HStack>
          </DrawerHeader>
          <DrawerBody>
            {selectedCase && (
              <VStack spacing={4} align="stretch">
                <Box p={4} bg="blue.50" borderRadius="md">
                  <HStack>
                    <Icon as={FaCalendarCheck} color="blue.500" />
                    <Box>
                      <Text fontWeight="bold">Next Court Date</Text>
                      <Text fontSize="lg">{formatDate(selectedCase.nextCourtDate)}</Text>
                      <Text fontSize="sm" color="gray.600">
                        {selectedCase.courtroom} with {selectedCase.judge}
                      </Text>
                    </Box>
                  </HStack>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Case Timeline</Text>
                  <VStack align="stretch" spacing={3}>
                    <HStack>
                      <Box w="8px" h="8px" bg="green.500" borderRadius="full" />
                      <Text fontSize="sm">Case Assigned: {formatDate(selectedCase.assignedDate)}</Text>
                    </HStack>
                    <HStack>
                      <Box w="8px" h="8px" bg="blue.500" borderRadius="full" />
                      <Text fontSize="sm">Last Action: {formatDate(selectedCase.lastActionDate)}</Text>
                    </HStack>
                    <HStack>
                      <Box w="8px" h="8px" bg="orange.500" borderRadius="full" />
                      <Text fontSize="sm">Next Court Date: {formatDate(selectedCase.nextCourtDate)}</Text>
                    </HStack>
                  </VStack>
                </Box>

                <Box>
                  <Text fontWeight="bold" mb={2}>Set Reminder</Text>
                  <HStack>
                    <Input type="datetime-local" />
                    <Button colorScheme="blue" size="sm">
                      Set
                    </Button>
                  </HStack>
                </Box>
              </VStack>
            )}
          </DrawerBody>
          <DrawerFooter>
            <Button variant="outline" mr={3} onClick={onCalendarClose}>
              Close
            </Button>
            <Button colorScheme="blue" leftIcon={<FaCalendarAlt />}>
              Add to Calendar
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Advanced Filter Modal */}
      <Modal isOpen={isFilterOpen} onClose={onFilterClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Advanced Case Filters</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Stack spacing={4}>
              <Box>
                <Text mb={2} fontWeight="medium">Case Type</Text>
                <Select
                  placeholder="All case types"
                  value={filters.caseType}
                  onChange={(e) => setFilters({...filters, caseType: e.target.value})}
                >
                  <option value="Commercial Litigation">Commercial Litigation</option>
                  <option value="Family Law">Family Law</option>
                  <option value="Probate">Probate</option>
                  <option value="Criminal Defense">Criminal Defense</option>
                  <option value="Intellectual Property">Intellectual Property</option>
                  <option value="Labor Law">Labor Law</option>
                  <option value="Estate Planning">Estate Planning</option>
                  <option value="Contract Dispute">Contract Dispute</option>
                </Select>
              </Box>
              
              <Box>
                <Text mb={2} fontWeight="medium">Priority Level</Text>
                <Select
                  placeholder="All priorities"
                  value={filters.priority}
                  onChange={(e) => setFilters({...filters, priority: e.target.value})}
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </Select>
              </Box>
              
              <Box>
                <Text mb={2} fontWeight="medium">Date Range</Text>
                <HStack>
                  <Input type="date" placeholder="From date" />
                  <Text>to</Text>
                  <Input type="date" placeholder="To date" />
                </HStack>
              </Box>
            </Stack>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={resetFilters}>
              Reset Filters
            </Button>
            <Button colorScheme="blue" onClick={onFilterClose}>
              Apply Filters
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default AssignedCases;