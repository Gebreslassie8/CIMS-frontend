import { useState, useEffect } from 'react';
import {
  Box, Flex, Heading, Text, Button,
  Select, Input, Stack, useDisclosure, useToast,
  Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalCloseButton, ModalBody, ModalFooter,
  Table, Thead, Tbody, Tr, Th, Td, Tag,
  useBreakpointValue, IconButton, Tooltip,
  VStack, HStack, Badge, Divider,
  FormControl, FormLabel, Textarea,
  SimpleGrid, Tabs, TabList, TabPanels, Tab, TabPanel,
  Card, CardHeader, CardBody, CardFooter,
  Progress, Stat, StatLabel, StatNumber,
  Avatar, List, ListItem, ListIcon,
  Grid, GridItem
} from '@chakra-ui/react';
import { 
  FaCalendarAlt, FaFilter, FaSearch, FaInfoCircle,
  FaChevronLeft, FaChevronRight, FaPlus,
  FaEdit, FaTrash, FaClock, FaGavel,
  FaUserTie, FaMapMarkerAlt, FaSave,
  FaTimes, FaCalendarCheck, FaBell,
  FaPrint, FaDownload, FaShareAlt,
  FaExclamationTriangle, FaCheckCircle,
  FaUser, FaCalendarDay, FaCalendarWeek,
  FaCalendar, FaRegCalendarAlt, FaRegClock
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const HearingSchedule = () => {
  // Initial mock data for hearings
  const initialHearings = [
    {
      id: 'H-2023-1001',
      caseId: 'C-2023-0456',
      caseName: 'Smith vs. Acme Corp',
      date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().slice(0, 16),
      duration: 60,
      courtroom: 'Courtroom 4A',
      judge: 'Hon. Johnson',
      type: 'Motion Hearing',
      status: 'scheduled',
      priority: 'high',
      description: 'Motion for summary judgment',
      clientName: 'John Smith',
      attorney: 'Atty. Michael Johnson',
      notes: 'Bring all discovery documents',
      preparationTime: 120,
      documents: ['Complaint.pdf', 'Motion.pdf'],
      reminders: ['1 day before', '2 hours before']
    },
    {
      id: 'H-2023-1002',
      caseId: 'C-2023-0789',
      caseName: 'Doe Estate Settlement',
      date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().slice(0, 16),
      duration: 45,
      courtroom: 'Courtroom 5B',
      judge: 'Hon. Williams',
      type: 'Status Conference',
      status: 'scheduled',
      priority: 'medium',
      description: 'Probate hearing',
      clientName: 'Jane Doe',
      attorney: 'Atty. Jennifer Williams',
      notes: 'Beneficiaries will be present',
      preparationTime: 90,
      documents: ['Will.pdf', 'Inventory.pdf'],
      reminders: ['2 days before', 'Morning of']
    },
    {
      id: 'H-2023-1003',
      caseId: 'C-2023-0912',
      caseName: 'Johnson Divorce Case',
      date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().slice(0, 16),
      duration: 120,
      courtroom: 'Courtroom 3C',
      judge: 'Hon. Rodriguez',
      type: 'Final Hearing',
      status: 'scheduled',
      priority: 'high',
      description: 'Final divorce settlement',
      clientName: 'Robert Johnson',
      attorney: 'Atty. Maria Rodriguez',
      notes: 'Mediation agreement reached',
      preparationTime: 180,
      documents: ['Settlement.pdf', 'Financials.pdf'],
      reminders: ['3 days before', '1 hour before']
    },
    {
      id: 'H-2023-1004',
      caseId: 'C-2022-1123',
      caseName: 'City Zoning Dispute',
      date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().slice(0, 16),
      duration: 90,
      courtroom: 'Courtroom 2A',
      judge: 'Hon. Chen',
      type: 'Appeal Hearing',
      status: 'scheduled',
      priority: 'medium',
      description: 'Zoning appeal review',
      clientName: 'City Planning Dept.',
      attorney: 'Atty. Thomas Wilson',
      notes: 'Expert witnesses scheduled',
      preparationTime: 240,
      documents: ['Appeal.pdf', 'Expert_Report.pdf'],
      reminders: ['1 week before', 'Day before']
    },
    {
      id: 'H-2023-1005',
      caseId: 'C-2023-1256',
      caseName: 'Anderson Patent Case',
      date: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString().slice(0, 16),
      duration: 180,
      courtroom: 'Courtroom 6D',
      judge: 'Hon. Davis',
      type: 'Trial',
      status: 'scheduled',
      priority: 'high',
      description: 'Patent infringement trial',
      clientName: 'Tech Innovations LLC',
      attorney: 'Atty. Sarah Anderson',
      notes: 'Jury selection complete',
      preparationTime: 480,
      documents: ['Complaint.pdf', 'Evidence.pdf', 'Witness_List.pdf'],
      reminders: ['2 weeks before', '3 days before', 'Morning of']
    }
  ];

  // Responsive values
  const isMobile = useBreakpointValue({ base: true, md: false });
  const buttonSize = useBreakpointValue({ base: 'sm', md: 'md' });
  const headingSize = useBreakpointValue({ base: 'lg', md: 'xl' });
  const pageSize = useBreakpointValue({ base: 5, md: 10 });

  // State
  const [hearings, setHearings] = useState([]);
  const [filteredHearings, setFilteredHearings] = useState([]);
  const [filters, setFilters] = useState({
    caseId: '',
    dateRange: 'upcoming',
    courtroom: '',
    priority: '',
    type: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [activeView, setActiveView] = useState('list'); // 'list' or 'calendar'
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Modals
  const { isOpen: isAddOpen, onOpen: onAddOpen, onClose: onAddClose } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();
  const { isOpen: isDetailOpen, onOpen: onDetailOpen, onClose: onDetailClose } = useDisclosure();
  const { isOpen: isScheduleOpen, onOpen: onScheduleOpen, onClose: onScheduleClose } = useDisclosure();
  
  const [selectedHearing, setSelectedHearing] = useState(null);
  const [newHearing, setNewHearing] = useState({
    caseId: '',
    caseName: '',
    date: '',
    duration: 60,
    courtroom: '',
    judge: '',
    type: '',
    priority: 'medium',
    description: '',
    clientName: '',
    attorney: '',
    notes: '',
    preparationTime: 120,
    documents: [],
    reminders: []
  });

  const toast = useToast();

  // Load initial data
  useEffect(() => {
    setHearings(initialHearings);
    setFilteredHearings(initialHearings);
  }, []);

  // Apply filters
  useEffect(() => {
    let results = [...hearings];
    
    if (filters.caseId) {
      results = results.filter(h => 
        h.caseId.toLowerCase().includes(filters.caseId.toLowerCase()) || 
        h.caseName.toLowerCase().includes(filters.caseId.toLowerCase())
      );
    }

    if (filters.dateRange === 'today') {
      const today = new Date().toDateString();
      results = results.filter(h => new Date(h.date).toDateString() === today);
    } else if (filters.dateRange === 'week') {
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      results = results.filter(h => {
        const hearingDate = new Date(h.date);
        return hearingDate >= today && hearingDate <= nextWeek;
      });
    } else if (filters.dateRange === 'month') {
      const today = new Date();
      const nextMonth = new Date(today);
      nextMonth.setMonth(today.getMonth() + 1);
      results = results.filter(h => {
        const hearingDate = new Date(h.date);
        return hearingDate >= today && hearingDate <= nextMonth;
      });
    }

    if (filters.courtroom) {
      results = results.filter(h => 
        h.courtroom.toLowerCase().includes(filters.courtroom.toLowerCase())
      );
    }

    if (filters.priority) {
      results = results.filter(h => h.priority === filters.priority);
    }

    if (filters.type) {
      results = results.filter(h => h.type.toLowerCase().includes(filters.type.toLowerCase()));
    }

    setFilteredHearings(results);
    setCurrentPage(1);
  }, [filters, hearings]);

  // Statistics
  const stats = {
    totalHearings: hearings.length,
    todayHearings: hearings.filter(h => new Date(h.date).toDateString() === new Date().toDateString()).length,
    weekHearings: hearings.filter(h => {
      const hearingDate = new Date(h.date);
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(today.getDate() + 7);
      return hearingDate >= today && hearingDate <= nextWeek;
    }).length,
    highPriority: hearings.filter(h => h.priority === 'high').length
  };

  // Pagination
  const totalPages = Math.ceil(filteredHearings.length / pageSize);
  const paginatedHearings = filteredHearings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'gray';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'scheduled': return 'blue';
      case 'confirmed': return 'green';
      case 'pending': return 'yellow';
      case 'cancelled': return 'red';
      default: return 'gray';
    }
  };

  // CRUD Operations
  const handleViewDetails = (hearing) => {
    setSelectedHearing(hearing);
    onDetailOpen();
  };

  const handleAddHearing = () => {
    if (!validateHearingForm(newHearing)) return;
    
    const newId = `H-${new Date().getFullYear()}-${String(hearings.length + 1001).slice(-4)}`;
    
    const hearingToAdd = {
      ...newHearing,
      id: newId,
      status: 'scheduled'
    };
    
    setHearings(prev => [hearingToAdd, ...prev]);
    setFilteredHearings(prev => [hearingToAdd, ...prev]);
    
    toast({
      title: 'Hearing Scheduled',
      description: 'New hearing has been added to your schedule.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    resetHearingForm();
    onAddClose();
  };

  const handleEditClick = (hearing) => {
    setSelectedHearing({...hearing});
    onEditOpen();
  };

  const handleUpdateHearing = () => {
    if (!validateHearingForm(selectedHearing)) return;
    
    const updatedHearings = hearings.map(h => 
      h.id === selectedHearing.id ? selectedHearing : h
    );
    
    setHearings(updatedHearings);
    setFilteredHearings(updatedHearings);
    
    toast({
      title: 'Hearing Updated',
      description: 'Hearing schedule has been updated successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    onEditClose();
  };

  const handleDeleteHearing = (hearingId) => {
    const updatedHearings = hearings.filter(h => h.id !== hearingId);
    setHearings(updatedHearings);
    setFilteredHearings(updatedHearings);
    
    toast({
      title: 'Hearing Removed',
      description: 'Hearing has been removed from your schedule.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const validateHearingForm = (hearing) => {
    if (!hearing.caseId.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Case ID is required.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    }

    if (!hearing.caseName.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Case name is required.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    }

    if (!hearing.date) {
      toast({
        title: 'Validation Error',
        description: 'Date and time are required.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    }

    return true;
  };

  const resetHearingForm = () => {
    setNewHearing({
      caseId: '',
      caseName: '',
      date: '',
      duration: 60,
      courtroom: '',
      judge: '',
      type: '',
      priority: 'medium',
      description: '',
      clientName: '',
      attorney: '',
      notes: '',
      preparationTime: 120,
      documents: [],
      reminders: []
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTimeOnly = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysUntil = (dateString) => {
    const hearingDate = new Date(dateString);
    const today = new Date();
    const diffTime = hearingDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 0) return 'Past';
    return `In ${diffDays} days`;
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    
    return pages;
  };

  const generateScheduleReport = () => {
    toast({
      title: 'Schedule Report Generated',
      description: 'Your hearing schedule report is ready for download.',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  const sendScheduleReminders = () => {
    toast({
      title: 'Reminders Sent',
      description: 'Hearing reminders have been sent to all clients.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <Box maxW="container.xl" mx="auto" p={{ base: 3, md: 4, lg: 6 }}>
      {/* Header */}
      <Flex justify="space-between" align="center" mb={6}>
        <Flex align="center">
          <FaCalendarCheck style={{ fontSize: '24px', marginRight: '12px', color: '#3182CE' }} />
          <Heading as="h1" size={headingSize}>
            Hearing Schedule
          </Heading>
        </Flex>
        
        <Flex gap={2}>
          <Tooltip label="Generate Report">
            <IconButton
              icon={<FaDownload />}
              aria-label="Report"
              size={buttonSize}
              variant="outline"
              onClick={generateScheduleReport}
            />
          </Tooltip>
          
          <Tooltip label="Send Reminders">
            <IconButton
              icon={<FaBell />}
              aria-label="Reminders"
              size={buttonSize}
              variant="outline"
              onClick={sendScheduleReminders}
            />
          </Tooltip>
          
          <Button 
            leftIcon={<FaPlus />} 
            colorScheme="blue" 
            size={buttonSize}
            onClick={onAddOpen}
          >
            Schedule Hearing
          </Button>
        </Flex>
      </Flex>

      {/* Statistics */}
      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
        <Card>
          <CardBody>
            <Stat>
              <HStack>
                <Avatar bg="blue.100" color="blue.600" icon={<FaCalendarDay />} size="sm" />
                <Box>
                  <StatLabel color="gray.600">Today</StatLabel>
                  <StatNumber color="blue.600">{stats.todayHearings}</StatNumber>
                </Box>
              </HStack>
            </Stat>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <Stat>
              <HStack>
                <Avatar bg="green.100" color="green.600" icon={<FaCalendarWeek />} size="sm" />
                <Box>
                  <StatLabel color="gray.600">This Week</StatLabel>
                  <StatNumber color="green.600">{stats.weekHearings}</StatNumber>
                </Box>
              </HStack>
            </Stat>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <Stat>
              <HStack>
                <Avatar bg="red.100" color="red.600" icon={<FaExclamationTriangle />} size="sm" />
                <Box>
                  <StatLabel color="gray.600">High Priority</StatLabel>
                  <StatNumber color="red.600">{stats.highPriority}</StatNumber>
                </Box>
              </HStack>
            </Stat>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <Stat>
              <HStack>
                <Avatar bg="purple.100" color="purple.600" icon={<FaCalendar />} size="sm" />
                <Box>
                  <StatLabel color="gray.600">Total Scheduled</StatLabel>
                  <StatNumber color="purple.600">{stats.totalHearings}</StatNumber>
                </Box>
              </HStack>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* Quick Filters */}
      <Card shadow="sm" mb={6}>
        <CardBody>
          <SimpleGrid columns={{ base: 1, md: 5 }} spacing={4}>
            <FormControl>
              <FormLabel fontSize="sm">Search Cases</FormLabel>
              <Input
                placeholder="Case ID or name"
                value={filters.caseId}
                onChange={(e) => handleFilterChange('caseId', e.target.value)}
                size="sm"
              />
            </FormControl>
            
            <FormControl>
              <FormLabel fontSize="sm">Date Range</FormLabel>
              <Select
                value={filters.dateRange}
                onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                size="sm"
              >
                <option value="upcoming">All Upcoming</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </Select>
            </FormControl>
            
            <FormControl>
              <FormLabel fontSize="sm">Courtroom</FormLabel>
              <Select
                value={filters.courtroom}
                onChange={(e) => handleFilterChange('courtroom', e.target.value)}
                size="sm"
              >
                <option value="">All Courtrooms</option>
                <option value="Courtroom 4A">Courtroom 4A</option>
                <option value="Courtroom 5B">Courtroom 5B</option>
                <option value="Courtroom 3C">Courtroom 3C</option>
                <option value="Courtroom 2A">Courtroom 2A</option>
                <option value="Courtroom 6D">Courtroom 6D</option>
              </Select>
            </FormControl>
            
            <FormControl>
              <FormLabel fontSize="sm">Priority</FormLabel>
              <Select
                value={filters.priority}
                onChange={(e) => handleFilterChange('priority', e.target.value)}
                size="sm"
              >
                <option value="">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </Select>
            </FormControl>
            
            <FormControl>
              <FormLabel fontSize="sm">Hearing Type</FormLabel>
              <Select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                size="sm"
              >
                <option value="">All Types</option>
                <option value="Motion Hearing">Motion Hearing</option>
                <option value="Status Conference">Status Conference</option>
                <option value="Final Hearing">Final Hearing</option>
                <option value="Appeal Hearing">Appeal Hearing</option>
                <option value="Trial">Trial</option>
              </Select>
            </FormControl>
          </SimpleGrid>
        </CardBody>
      </Card>

      {/* View Toggle */}
      <Flex justify="space-between" align="center" mb={4}>
        <Text fontSize="sm" color="gray.500">
          Showing {filteredHearings.length} scheduled hearings
        </Text>
        
        <HStack spacing={2}>
          <Button
            size="sm"
            variant={activeView === 'list' ? 'solid' : 'outline'}
            colorScheme={activeView === 'list' ? 'blue' : 'gray'}
            onClick={() => setActiveView('list')}
          >
            List View
          </Button>
          <Button
            size="sm"
            variant={activeView === 'calendar' ? 'solid' : 'outline'}
            colorScheme={activeView === 'calendar' ? 'blue' : 'gray'}
            onClick={() => setActiveView('calendar')}
          >
            Calendar View
          </Button>
        </HStack>
      </Flex>

      {/* Hearing List View */}
      {activeView === 'list' && (
        <MotionBox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Box 
            borderWidth="1px" 
            borderRadius="lg" 
            overflow="hidden"
            boxShadow="sm"
            mb={4}
          >
            <Table variant="simple">
              <Thead bg="gray.50">
                <Tr>
                  <Th>Hearing Details</Th>
                  {!isMobile && <Th>Date & Time</Th>}
                  <Th>Courtroom</Th>
                  {!isMobile && <Th>Preparation</Th>}
                  <Th>Priority</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {paginatedHearings.length > 0 ? (
                  paginatedHearings.map(hearing => (
                    <Tr 
                      key={hearing.id}
                      _hover={{ bg: 'gray.50' }}
                      transition="background 0.2s"
                    >
                      <Td>
                        <Box>
                          <Text fontWeight="medium">{hearing.caseName}</Text>
                          <Text fontSize="sm" color="gray.500">{hearing.caseId}</Text>
                          <Text fontSize="xs" color="gray.600">{hearing.type}</Text>
                          {isMobile && (
                            <Text fontSize="xs" color="gray.600" mt={1}>
                              {formatDateTime(hearing.date)}
                            </Text>
                          )}
                        </Box>
                      </Td>
                      {!isMobile && (
                        <Td>
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="medium">
                              {new Date(hearing.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </Text>
                            <Text fontSize="sm" color="gray.600">
                              {formatTimeOnly(hearing.date)}
                            </Text>
                            <Badge colorScheme="gray" size="sm">
                              {getDaysUntil(hearing.date)}
                            </Badge>
                          </VStack>
                        </Td>
                      )}
                      <Td>
                        <VStack align="start" spacing={0}>
                          <HStack>
                            <FaMapMarkerAlt color="#718096" size="10px" />
                            <Text fontSize="sm">{hearing.courtroom}</Text>
                          </HStack>
                          <Text fontSize="xs" color="gray.500">{hearing.judge}</Text>
                        </VStack>
                      </Td>
                      {!isMobile && (
                        <Td>
                          <VStack align="start" spacing={1}>
                            <Text fontSize="sm">{hearing.preparationTime} min prep</Text>
                            <Progress 
                              value={50} 
                              size="xs" 
                              colorScheme="blue" 
                              width="100px"
                            />
                          </VStack>
                        </Td>
                      )}
                      <Td>
                        <Badge 
                          colorScheme={getPriorityColor(hearing.priority)}
                          variant="solid"
                        >
                          {hearing.priority}
                        </Badge>
                      </Td>
                      <Td>
                        <HStack spacing={1}>
                          <Tooltip label="View Details">
                            <IconButton
                              icon={<FaInfoCircle />}
                              aria-label="View details"
                              size="sm"
                              variant="ghost"
                              colorScheme="blue"
                              onClick={() => handleViewDetails(hearing)}
                            />
                          </Tooltip>
                          <Tooltip label="Edit Schedule">
                            <IconButton
                              icon={<FaEdit />}
                              aria-label="Edit hearing"
                              size="sm"
                              variant="ghost"
                              colorScheme="green"
                              onClick={() => handleEditClick(hearing)}
                            />
                          </Tooltip>
                          <Tooltip label="Remove from Schedule">
                            <IconButton
                              icon={<FaTrash />}
                              aria-label="Delete hearing"
                              size="sm"
                              variant="ghost"
                              colorScheme="red"
                              onClick={() => handleDeleteHearing(hearing.id)}
                            />
                          </Tooltip>
                        </HStack>
                      </Td>
                    </Tr>
                  ))
                ) : (
                  <Tr>
                    <Td colSpan={isMobile ? 4 : 6} textAlign="center" py={8}>
                      <VStack spacing={3}>
                        <FaRegCalendarAlt size="48px" color="#CBD5E0" />
                        <Text color="gray.500">No hearings scheduled for selected filters</Text>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setFilters({
                            caseId: '',
                            dateRange: 'upcoming',
                            courtroom: '',
                            priority: '',
                            type: ''
                          })}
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

          {/* Pagination */}
          {filteredHearings.length > 0 && (
            <Flex justify="space-between" align="center" mt={6}>
              <Text fontSize="sm" color="gray.500">
                Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, filteredHearings.length)} of {filteredHearings.length} hearings
              </Text>
              
              <HStack spacing={2}>
                <Button
                  leftIcon={<FaChevronLeft />}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  isDisabled={currentPage === 1}
                  size={buttonSize}
                  variant="outline"
                >
                  Previous
                </Button>
                
                {getPageNumbers().map((page, index) => (
                  page === '...' ? (
                    <Text key={`dots-${index}`} px={2} color="gray.500">...</Text>
                  ) : (
                    <Button
                      key={page}
                      size="sm"
                      variant={currentPage === page ? "solid" : "outline"}
                      colorScheme={currentPage === page ? "blue" : "gray"}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </Button>
                  )
                ))}
                
                <Button
                  rightIcon={<FaChevronRight />}
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  isDisabled={currentPage === totalPages}
                  size={buttonSize}
                  variant="outline"
                >
                  Next
                </Button>
              </HStack>
            </Flex>
          )}
        </MotionBox>
      )}

      {/* Calendar View */}
      {activeView === 'calendar' && (
        <MotionBox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <SimpleGrid columns={{ base: 1, md: 7 }} spacing={2} mb={6}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <Box key={day} textAlign="center" p={2} bg="gray.50" borderRadius="md">
                <Text fontWeight="bold" color="gray.600">{day}</Text>
              </Box>
            ))}
            
            {Array.from({ length: 35 }, (_, i) => {
              const date = new Date();
              date.setDate(date.getDate() + i - 15); // Show 3 weeks
              const dayHearings = hearings.filter(h => 
                new Date(h.date).toDateString() === date.toDateString()
              );
              
              return (
                <Box
                  key={i}
                  minHeight="120px"
                  p={2}
                  borderWidth="1px"
                  borderRadius="md"
                  borderColor="gray.200"
                  bg={date.toDateString() === new Date().toDateString() ? 'blue.50' : 'white'}
                >
                  <Flex justify="space-between" mb={1}>
                    <Text fontSize="sm" fontWeight={date.toDateString() === new Date().toDateString() ? 'bold' : 'normal'}>
                      {date.getDate()}
                    </Text>
                    {dayHearings.length > 0 && (
                      <Badge colorScheme="blue" size="sm">
                        {dayHearings.length}
                      </Badge>
                    )}
                  </Flex>
                  
                  <VStack spacing={1} align="stretch">
                    {dayHearings.slice(0, 2).map(hearing => (
                      <Box
                        key={hearing.id}
                        p={1}
                        bg={`${getPriorityColor(hearing.priority)}.100`}
                        borderRadius="sm"
                        fontSize="xs"
                        cursor="pointer"
                        onClick={() => handleViewDetails(hearing)}
                        _hover={{ opacity: 0.8 }}
                      >
                        <Text noOfLines={1} fontWeight="medium">
                          {hearing.caseName}
                        </Text>
                        <Text noOfLines={1} color="gray.600">
                          {formatTimeOnly(hearing.date)}
                        </Text>
                      </Box>
                    ))}
                    {dayHearings.length > 2 && (
                      <Text fontSize="xs" color="gray.500" textAlign="center">
                        +{dayHearings.length - 2} more
                      </Text>
                    )}
                  </VStack>
                </Box>
              );
            })}
          </SimpleGrid>
        </MotionBox>
      )}

      {/* Upcoming Highlights */}
      <Card shadow="sm" mb={6}>
        <CardHeader>
          <Heading as="h3" size="md">Upcoming Hearings</Heading>
        </CardHeader>
        <CardBody>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            {hearings
              .filter(h => new Date(h.date) > new Date())
              .slice(0, 3)
              .map(hearing => (
                <Card key={hearing.id} variant="outline">
                  <CardBody>
                    <VStack align="stretch" spacing={2}>
                      <Flex justify="space-between" align="flex-start">
                        <Text fontWeight="bold" fontSize="sm">{hearing.caseName}</Text>
                        <Badge colorScheme={getPriorityColor(hearing.priority)} size="sm">
                          {hearing.priority}
                        </Badge>
                      </Flex>
                      <Text fontSize="sm" color="gray.600">{formatDateTime(hearing.date)}</Text>
                      <HStack>
                        <FaMapMarkerAlt size="12px" color="#718096" />
                        <Text fontSize="sm">{hearing.courtroom}</Text>
                      </HStack>
                      <Text fontSize="xs" color="gray.500">{hearing.type}</Text>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => handleViewDetails(hearing)}
                      >
                        View Details
                      </Button>
                    </VStack>
                  </CardBody>
                </Card>
              ))}
          </SimpleGrid>
        </CardBody>
      </Card>

      {/* Modals */}
      {/* Add Hearing Modal */}
      <Modal isOpen={isAddOpen} onClose={onAddClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaCalendarCheck />
              <Text>Schedule New Hearing</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Tabs>
              <TabList>
                <Tab>Basic Info</Tab>
                <Tab>Details</Tab>
                <Tab>Preparation</Tab>
              </TabList>
              <TabPanels>
                <TabPanel>
                  <Stack spacing={4}>
                    <SimpleGrid columns={2} spacing={4}>
                      <FormControl isRequired>
                        <FormLabel>Case ID</FormLabel>
                        <Input
                          value={newHearing.caseId}
                          onChange={(e) => setNewHearing(prev => ({...prev, caseId: e.target.value}))}
                          placeholder="C-2023-0456"
                        />
                      </FormControl>
                      
                      <FormControl isRequired>
                        <FormLabel>Case Name</FormLabel>
                        <Input
                          value={newHearing.caseName}
                          onChange={(e) => setNewHearing(prev => ({...prev, caseName: e.target.value}))}
                        />
                      </FormControl>
                    </SimpleGrid>

                    <SimpleGrid columns={2} spacing={4}>
                      <FormControl isRequired>
                        <FormLabel>Date & Time</FormLabel>
                        <Input
                          type="datetime-local"
                          value={newHearing.date}
                          onChange={(e) => setNewHearing(prev => ({...prev, date: e.target.value}))}
                        />
                      </FormControl>
                      
                      <FormControl>
                        <FormLabel>Duration (minutes)</FormLabel>
                        <Select
                          value={newHearing.duration}
                          onChange={(e) => setNewHearing(prev => ({...prev, duration: parseInt(e.target.value)}))}
                        >
                          <option value={30}>30 minutes</option>
                          <option value={45}>45 minutes</option>
                          <option value={60}>60 minutes</option>
                          <option value={90}>90 minutes</option>
                          <option value={120}>120 minutes</option>
                          <option value={180}>180 minutes</option>
                        </Select>
                      </FormControl>
                    </SimpleGrid>

                    <SimpleGrid columns={2} spacing={4}>
                      <FormControl isRequired>
                        <FormLabel>Courtroom</FormLabel>
                        <Input
                          value={newHearing.courtroom}
                          onChange={(e) => setNewHearing(prev => ({...prev, courtroom: e.target.value}))}
                        />
                      </FormControl>
                      
                      <FormControl>
                        <FormLabel>Judge</FormLabel>
                        <Input
                          value={newHearing.judge}
                          onChange={(e) => setNewHearing(prev => ({...prev, judge: e.target.value}))}
                        />
                      </FormControl>
                    </SimpleGrid>
                  </Stack>
                </TabPanel>
                
                <TabPanel>
                  <Stack spacing={4}>
                    <SimpleGrid columns={2} spacing={4}>
                      <FormControl>
                        <FormLabel>Hearing Type</FormLabel>
                        <Select
                          value={newHearing.type}
                          onChange={(e) => setNewHearing(prev => ({...prev, type: e.target.value}))}
                        >
                          <option value="">Select type</option>
                          <option value="Motion Hearing">Motion Hearing</option>
                          <option value="Status Conference">Status Conference</option>
                          <option value="Final Hearing">Final Hearing</option>
                          <option value="Appeal Hearing">Appeal Hearing</option>
                          <option value="Trial">Trial</option>
                        </Select>
                      </FormControl>
                      
                      <FormControl>
                        <FormLabel>Priority</FormLabel>
                        <Select
                          value={newHearing.priority}
                          onChange={(e) => setNewHearing(prev => ({...prev, priority: e.target.value}))}
                        >
                          <option value="high">High</option>
                          <option value="medium">Medium</option>
                          <option value="low">Low</option>
                        </Select>
                      </FormControl>
                    </SimpleGrid>

                    <FormControl>
                      <FormLabel>Description</FormLabel>
                      <Textarea
                        value={newHearing.description}
                        onChange={(e) => setNewHearing(prev => ({...prev, description: e.target.value}))}
                        rows={3}
                      />
                    </FormControl>

                    <SimpleGrid columns={2} spacing={4}>
                      <FormControl>
                        <FormLabel>Client Name</FormLabel>
                        <Input
                          value={newHearing.clientName}
                          onChange={(e) => setNewHearing(prev => ({...prev, clientName: e.target.value}))}
                        />
                      </FormControl>
                      
                      <FormControl>
                        <FormLabel>Attorney</FormLabel>
                        <Input
                          value={newHearing.attorney}
                          onChange={(e) => setNewHearing(prev => ({...prev, attorney: e.target.value}))}
                        />
                      </FormControl>
                    </SimpleGrid>

                    <FormControl>
                      <FormLabel>Notes</FormLabel>
                      <Textarea
                        value={newHearing.notes}
                        onChange={(e) => setNewHearing(prev => ({...prev, notes: e.target.value}))}
                        rows={2}
                      />
                    </FormControl>
                  </Stack>
                </TabPanel>
                
                <TabPanel>
                  <Stack spacing={4}>
                    <FormControl>
                      <FormLabel>Preparation Time (minutes)</FormLabel>
                      <Input
                        type="number"
                        value={newHearing.preparationTime}
                        onChange={(e) => setNewHearing(prev => ({...prev, preparationTime: parseInt(e.target.value)}))}
                        placeholder="Estimated preparation time"
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel>Documents Required</FormLabel>
                      <Textarea
                        placeholder="List documents needed (comma separated)"
                        rows={2}
                        onChange={(e) => setNewHearing(prev => ({...prev, documents: e.target.value.split(',')}))}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel>Set Reminders</FormLabel>
                      <Select
                        multiple
                        onChange={(e) => setNewHearing(prev => ({...prev, reminders: Array.from(e.target.selectedOptions, option => option.value)}))}
                      >
                        <option value="1 week before">1 week before</option>
                        <option value="3 days before">3 days before</option>
                        <option value="1 day before">1 day before</option>
                        <option value="Morning of">Morning of hearing</option>
                        <option value="2 hours before">2 hours before</option>
                      </Select>
                    </FormControl>
                  </Stack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={onAddClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="blue" 
              leftIcon={<FaSave />}
              onClick={handleAddHearing}
            >
              Schedule Hearing
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Hearing Detail Modal */}
      <Modal isOpen={isDetailOpen} onClose={onDetailClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaInfoCircle />
              <Text>Hearing Schedule Details</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedHearing && (
              <VStack spacing={6} align="stretch">
                <Box>
                  <Text fontWeight="bold" fontSize="lg" mb={2}>
                    {selectedHearing.caseName}
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme={getPriorityColor(selectedHearing.priority)}>
                      {selectedHearing.priority} Priority
                    </Badge>
                    <Badge colorScheme={getStatusColor(selectedHearing.status)}>
                      {selectedHearing.status}
                    </Badge>
                  </HStack>
                </Box>

                <Divider />

                <SimpleGrid columns={2} spacing={6}>
                  <Box>
                    <Text fontSize="sm" color="gray.600" mb={1}>Date & Time</Text>
                    <Text fontWeight="medium">
                      {formatDateTime(selectedHearing.date)}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      {getDaysUntil(selectedHearing.date)}
                    </Text>
                  </Box>
                  
                  <Box>
                    <Text fontSize="sm" color="gray.600" mb={1}>Duration</Text>
                    <Text fontWeight="medium">{selectedHearing.duration} minutes</Text>
                  </Box>
                  
                  <Box>
                    <Text fontSize="sm" color="gray.600" mb={1}>Courtroom</Text>
                    <HStack>
                      <FaMapMarkerAlt color="#718096" />
                      <Text fontWeight="medium">{selectedHearing.courtroom}</Text>
                    </HStack>
                  </Box>
                  
                  <Box>
                    <Text fontSize="sm" color="gray.600" mb={1}>Judge</Text>
                    <Text fontWeight="medium">{selectedHearing.judge}</Text>
                  </Box>
                </SimpleGrid>

                <Divider />

                <Box>
                  <Text fontWeight="bold" mb={3}>Preparation Details</Text>
                  <VStack spacing={3} align="stretch">
                    <Box>
                      <Text fontSize="sm" color="gray.600">Estimated Preparation Time</Text>
                      <HStack>
                        <FaRegClock color="#718096" />
                        <Text fontWeight="medium">{selectedHearing.preparationTime} minutes</Text>
                      </HStack>
                    </Box>
                    
                    <Box>
                      <Text fontSize="sm" color="gray.600">Documents Required</Text>
                      <HStack spacing={2} flexWrap="wrap">
                        {selectedHearing.documents.map((doc, index) => (
                          <Badge key={index} colorScheme="blue" variant="subtle">
                            {doc}
                          </Badge>
                        ))}
                      </HStack>
                    </Box>
                    
                    <Box>
                      <Text fontSize="sm" color="gray.600">Reminders Set</Text>
                      <List spacing={1}>
                        {selectedHearing.reminders.map((reminder, index) => (
                          <ListItem key={index} fontSize="sm">
                            <ListIcon as={FaBell} color="green.500" />
                            {reminder}
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  </VStack>
                </Box>

                <Divider />

                <Box>
                  <Text fontWeight="bold" mb={3}>Additional Information</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Client</Text>
                      <Text fontWeight="medium">{selectedHearing.clientName}</Text>
                    </Box>
                    
                    <Box>
                      <Text fontSize="sm" color="gray.600">Attorney</Text>
                      <Text fontWeight="medium">{selectedHearing.attorney}</Text>
                    </Box>
                    
                    <Box>
                      <Text fontSize="sm" color="gray.600">Hearing Type</Text>
                      <Text fontWeight="medium">{selectedHearing.type}</Text>
                    </Box>
                    
                    <Box>
                      <Text fontSize="sm" color="gray.600">Case ID</Text>
                      <Text fontWeight="medium">{selectedHearing.caseId}</Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                {selectedHearing.notes && (
                  <Box>
                    <Text fontSize="sm" color="gray.600" mb={1}>Notes</Text>
                    <Text fontStyle="italic" color="gray.600">
                      {selectedHearing.notes}
                    </Text>
                  </Box>
                )}
              </VStack>
            )}
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="outline" onClick={onDetailClose}>
                Close
              </Button>
              <Button 
                colorScheme="blue" 
                leftIcon={<FaEdit />}
                onClick={() => {
                  onDetailClose();
                  onEditOpen();
                }}
              >
                Edit Schedule
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Edit Hearing Modal */}
      <Modal isOpen={isEditOpen} onClose={onEditClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaEdit />
              <Text>Edit Hearing Schedule</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedHearing && (
              <Stack spacing={4}>
                <SimpleGrid columns={2} spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Date & Time</FormLabel>
                    <Input
                      type="datetime-local"
                      value={selectedHearing.date}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, date: e.target.value}))}
                    />
                  </FormControl>
                  
                  <FormControl>
                    <FormLabel>Priority</FormLabel>
                    <Select
                      value={selectedHearing.priority}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, priority: e.target.value}))}
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </Select>
                  </FormControl>
                </SimpleGrid>

                <SimpleGrid columns={2} spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Courtroom</FormLabel>
                    <Input
                      value={selectedHearing.courtroom}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, courtroom: e.target.value}))}
                    />
                  </FormControl>
                  
                  <FormControl>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <Select
                      value={selectedHearing.duration}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, duration: parseInt(e.target.value)}))}
                    >
                      <option value={30}>30 minutes</option>
                      <option value={45}>45 minutes</option>
                      <option value={60}>60 minutes</option>
                      <option value={90}>90 minutes</option>
                      <option value={120}>120 minutes</option>
                      <option value={180}>180 minutes</option>
                    </Select>
                  </FormControl>
                </SimpleGrid>

                <FormControl>
                  <FormLabel>Preparation Time (minutes)</FormLabel>
                  <Input
                    type="number"
                    value={selectedHearing.preparationTime}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, preparationTime: parseInt(e.target.value)}))}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Status</FormLabel>
                  <Select
                    value={selectedHearing.status}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, status: e.target.value}))}
                  >
                    <option value="scheduled">Scheduled</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="pending">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel>Notes</FormLabel>
                  <Textarea
                    value={selectedHearing.notes}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, notes: e.target.value}))}
                    rows={3}
                  />
                </FormControl>
              </Stack>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={onEditClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="blue" 
              leftIcon={<FaSave />}
              onClick={handleUpdateHearing}
            >
              Update Schedule
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default HearingSchedule;