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
  SimpleGrid
} from '@chakra-ui/react';
import { 
  FaCalendarAlt, FaFilter, FaSearch, FaInfoCircle,
  FaChevronLeft, FaChevronRight, FaPlus,
  FaEdit, FaTrash, FaClock, FaGavel,
  FaUserTie, FaMapMarkerAlt, FaSave,
  FaTimes, FaCalendarCheck
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);

const HearingCalendar = () => {
  // Initial mock data
  const initialHearings = [
    {
      id: 'H-2023-1001',
      caseId: 'C-2023-0456',
      caseName: 'Smith vs. Acme Corp',
      date: '2023-11-15T09:30',
      duration: 60,
      courtroom: 'Courtroom 4A',
      judge: 'Hon. Johnson',
      type: 'Motion Hearing',
      status: 'upcoming',
      description: 'Motion for summary judgment',
      clientName: 'John Smith',
      attorney: 'Atty. Michael Johnson',
      notes: 'Bring all discovery documents'
    },
    {
      id: 'H-2023-1002',
      caseId: 'C-2023-0789',
      caseName: 'Doe Estate Settlement',
      date: '2023-11-18T14:00',
      duration: 45,
      courtroom: 'Courtroom 5B',
      judge: 'Hon. Williams',
      type: 'Status Conference',
      status: 'upcoming',
      description: 'Probate hearing',
      clientName: 'Jane Doe',
      attorney: 'Atty. Jennifer Williams',
      notes: 'Beneficiaries will be present'
    },
    {
      id: 'H-2023-1003',
      caseId: 'C-2023-0912',
      caseName: 'Johnson Divorce Case',
      date: '2023-11-20T10:30',
      duration: 120,
      courtroom: 'Courtroom 3C',
      judge: 'Hon. Rodriguez',
      type: 'Final Hearing',
      status: 'upcoming',
      description: 'Final divorce settlement',
      clientName: 'Robert Johnson',
      attorney: 'Atty. Maria Rodriguez',
      notes: 'Mediation agreement reached'
    },
    {
      id: 'H-2023-1004',
      caseId: 'C-2022-1123',
      caseName: 'City Zoning Dispute',
      date: '2023-11-22T13:15',
      duration: 90,
      courtroom: 'Courtroom 2A',
      judge: 'Hon. Chen',
      type: 'Appeal Hearing',
      status: 'upcoming',
      description: 'Zoning appeal review',
      clientName: 'City Planning Dept.',
      attorney: 'Atty. Thomas Wilson',
      notes: 'Expert witnesses scheduled'
    },
    {
      id: 'H-2023-1005',
      caseId: 'C-2023-1256',
      caseName: 'Anderson Patent Case',
      date: '2023-11-25T11:00',
      duration: 180,
      courtroom: 'Courtroom 6D',
      judge: 'Hon. Davis',
      type: 'Trial',
      status: 'completed',
      description: 'Patent infringement trial',
      clientName: 'Tech Innovations LLC',
      attorney: 'Atty. Sarah Anderson',
      notes: 'Jury selection complete'
    },
    {
      id: 'H-2023-1006',
      caseId: 'C-2023-1387',
      caseName: 'Williams Contract Dispute',
      date: '2023-11-28T09:00',
      duration: 60,
      courtroom: 'Courtroom 1B',
      judge: 'Hon. Parker',
      type: 'Pre-trial Conference',
      status: 'cancelled',
      description: 'Contract enforcement hearing',
      clientName: 'David Williams',
      attorney: 'Atty. James Parker',
      notes: 'Settlement negotiations ongoing'
    },
    {
      id: 'H-2023-1007',
      caseId: 'C-2023-1498',
      caseName: 'Brown Personal Injury',
      date: '2023-12-01T14:30',
      duration: 120,
      courtroom: 'Courtroom 7A',
      judge: 'Hon. Thompson',
      type: 'Motion Hearing',
      status: 'upcoming',
      description: 'Motion for damages',
      clientName: 'Emily Brown',
      attorney: 'Atty. Richard Thompson',
      notes: 'Medical expert testimony'
    },
    {
      id: 'H-2023-1008',
      caseId: 'C-2023-1509',
      caseName: 'Miller Family Law',
      date: '2023-12-04T10:00',
      duration: 90,
      courtroom: 'Courtroom 4C',
      judge: 'Hon. Garcia',
      type: 'Custody Hearing',
      status: 'rescheduled',
      description: 'Child custody modification',
      clientName: 'Lisa Miller',
      attorney: 'Atty. Carlos Garcia',
      notes: 'Child advocate present'
    },
    {
      id: 'H-2023-1009',
      caseId: 'C-2023-1610',
      caseName: 'Global Enterprises',
      date: '2023-12-07T13:45',
      duration: 60,
      courtroom: 'Courtroom 5A',
      judge: 'Hon. Martinez',
      type: 'Status Conference',
      status: 'upcoming',
      description: 'International contract dispute',
      clientName: 'Global Enterprises',
      attorney: 'Atty. Robert Martinez',
      notes: 'Translator required'
    },
    {
      id: 'H-2023-1010',
      caseId: 'C-2023-1721',
      caseName: 'Taylor vs. Insurance Co.',
      date: '2023-12-10T11:15',
      duration: 120,
      courtroom: 'Courtroom 3B',
      judge: 'Hon. Wilson',
      type: 'Arbitration',
      status: 'upcoming',
      description: 'Insurance claim arbitration',
      clientName: 'Michael Taylor',
      attorney: 'Atty. Patricia Wilson',
      notes: 'Arbitrator appointed'
    }
  ];

  // Responsive values
  const isMobile = useBreakpointValue({ base: true, md: false });
  const tableVariant = useBreakpointValue({ base: 'simple', md: 'striped' });
  const buttonSize = useBreakpointValue({ base: 'sm', md: 'md' });
  const headingSize = useBreakpointValue({ base: 'lg', md: 'xl' });
  const pageSize = useBreakpointValue({ base: 5, md: 10 });

  // State
  const [hearings, setHearings] = useState([]);
  const [filteredHearings, setFilteredHearings] = useState([]);
  const [filters, setFilters] = useState({
    caseId: '',
    startDate: '',
    endDate: '',
    courtroom: '',
    status: '',
    type: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  
  // Modals
  const { isOpen: isFilterOpen, onOpen: onFilterOpen, onClose: onFilterClose } = useDisclosure();
  const { isOpen: isDetailOpen, onOpen: onDetailOpen, onClose: onDetailClose } = useDisclosure();
  const { isOpen: isAddOpen, onOpen: onAddOpen, onClose: onAddClose } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();
  
  const [selectedHearing, setSelectedHearing] = useState(null);
  const [newHearing, setNewHearing] = useState({
    caseId: '',
    caseName: '',
    date: '',
    duration: 60,
    courtroom: '',
    judge: '',
    type: '',
    description: '',
    clientName: '',
    attorney: '',
    notes: '',
    status: 'upcoming'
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

    if (filters.startDate) {
      const start = new Date(filters.startDate);
      results = results.filter(h => new Date(h.date) >= start);
    }

    if (filters.endDate) {
      const end = new Date(filters.endDate);
      results = results.filter(h => new Date(h.date) <= end);
    }

    if (filters.courtroom) {
      results = results.filter(h => 
        h.courtroom.toLowerCase().includes(filters.courtroom.toLowerCase())
      );
    }

    if (filters.status) {
      results = results.filter(h => h.status === filters.status);
    }

    if (filters.type) {
      results = results.filter(h => h.type.toLowerCase().includes(filters.type.toLowerCase()));
    }

    setFilteredHearings(results);
    setCurrentPage(1);
  }, [filters, hearings]);

  // Pagination
  const totalPages = Math.ceil(filteredHearings.length / pageSize);
  const paginatedHearings = filteredHearings.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      caseId: '',
      startDate: '',
      endDate: '',
      courtroom: '',
      status: '',
      type: ''
    });
    onFilterClose();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'upcoming': return 'blue';
      case 'completed': return 'green';
      case 'cancelled': return 'red';
      case 'rescheduled': return 'orange';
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
    
    // Generate a new ID
    const newId = `H-${new Date().getFullYear()}-${String(hearings.length + 1001).slice(-4)}`;
    
    const hearingToAdd = {
      ...newHearing,
      id: newId
    };
    
    setHearings(prev => [hearingToAdd, ...prev]);
    setFilteredHearings(prev => [hearingToAdd, ...prev]);
    
    toast({
      title: 'Hearing Added',
      description: 'New hearing has been scheduled successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    // Reset form
    resetHearingForm();
    onAddClose();
  };

  const handleEditClick = (hearing) => {
    setSelectedHearing(hearing);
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
      description: 'Hearing details have been updated successfully.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    onEditClose();
  };

  const handleDeleteClick = (hearing) => {
    setSelectedHearing(hearing);
    onDeleteOpen();
  };

  const handleDeleteHearing = () => {
    const updatedHearings = hearings.filter(h => h.id !== selectedHearing.id);
    setHearings(updatedHearings);
    setFilteredHearings(updatedHearings);
    
    toast({
      title: 'Hearing Deleted',
      description: 'Hearing has been removed from the calendar.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    onDeleteClose();
    if (isDetailOpen) onDetailClose();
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

    if (!hearing.courtroom.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Courtroom is required.',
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
      description: '',
      clientName: '',
      attorney: '',
      notes: '',
      status: 'upcoming'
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

  return (
    <Box maxW="container.xl" mx="auto" p={{ base: 3, md: 4, lg: 6 }}>
      {/* Header */}
      <Flex justify="space-between" align="center" mb={6}>
        <Flex align="center">
          <FaCalendarAlt style={{ fontSize: '24px', marginRight: '12px', color: '#3182CE' }} />
          <Heading as="h1" size={headingSize}>
            Hearing Calendar
          </Heading>
        </Flex>
        
        <Flex gap={2}>
          <Tooltip label="Advanced Filters">
            <IconButton
              icon={<FaFilter />}
              onClick={onFilterOpen}
              aria-label="Filters"
              size={buttonSize}
              variant="outline"
            />
          </Tooltip>
          
          <Button 
            leftIcon={<FaPlus />} 
            colorScheme="blue" 
            size={buttonSize}
            onClick={onAddOpen}
          >
            Add Hearing
          </Button>
        </Flex>
      </Flex>

      {/* Quick Filters */}
      <Flex 
        direction={{ base: 'column', md: 'row' }} 
        gap={3} 
        mb={6}
        align={{ base: 'stretch', md: 'center' }}
      >
        <Input
          placeholder="Search by case ID or name"
          value={filters.caseId}
          onChange={(e) => handleFilterChange('caseId', e.target.value)}
          size={buttonSize}
          flex={{ md: 1 }}
        />
        
        <Select
          placeholder="All Courtrooms"
          value={filters.courtroom}
          onChange={(e) => handleFilterChange('courtroom', e.target.value)}
          size={buttonSize}
          width={{ base: '100%', md: '200px' }}
        >
          <option value="Courtroom 1A">Courtroom 1A</option>
          <option value="Courtroom 1B">Courtroom 1B</option>
          <option value="Courtroom 2A">Courtroom 2A</option>
          <option value="Courtroom 3B">Courtroom 3B</option>
          <option value="Courtroom 3C">Courtroom 3C</option>
          <option value="Courtroom 4A">Courtroom 4A</option>
          <option value="Courtroom 4C">Courtroom 4C</option>
          <option value="Courtroom 5A">Courtroom 5A</option>
          <option value="Courtroom 5B">Courtroom 5B</option>
          <option value="Courtroom 6D">Courtroom 6D</option>
          <option value="Courtroom 7A">Courtroom 7A</option>
        </Select>
        
        <Select
          placeholder="All Statuses"
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          size={buttonSize}
          width={{ base: '100%', md: '180px' }}
        >
          <option value="upcoming">Upcoming</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="rescheduled">Rescheduled</option>
        </Select>
      </Flex>

      {/* Hearing List */}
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
          <Table variant={tableVariant}>
            <Thead bg="gray.50">
              <Tr>
                <Th>Case Details</Th>
                {!isMobile && <Th>Date & Time</Th>}
                <Th>Courtroom</Th>
                {!isMobile && <Th>Judge</Th>}
                <Th>Type</Th>
                <Th>Status</Th>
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
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </Text>
                          <Text fontSize="sm" color="gray.600">
                            {formatTimeOnly(hearing.date)}
                          </Text>
                          <Badge colorScheme="gray" size="sm">
                            {hearing.duration} min
                          </Badge>
                        </VStack>
                      </Td>
                    )}
                    <Td>
                      <HStack>
                        <FaMapMarkerAlt color="#718096" size="12px" />
                        <Text>{hearing.courtroom}</Text>
                      </HStack>
                    </Td>
                    {!isMobile && (
                      <Td>
                        <HStack>
                          <FaGavel color="#718096" size="12px" />
                          <Text>{hearing.judge}</Text>
                        </HStack>
                      </Td>
                    )}
                    <Td>
                      <Badge colorScheme="purple" variant="subtle">
                        {hearing.type}
                      </Badge>
                    </Td>
                    <Td>
                      <Tag 
                        colorScheme={getStatusColor(hearing.status)}
                        size={buttonSize}
                      >
                        {hearing.status}
                      </Tag>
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
                        <Tooltip label="Edit Hearing">
                          <IconButton
                            icon={<FaEdit />}
                            aria-label="Edit hearing"
                            size="sm"
                            variant="ghost"
                            colorScheme="green"
                            onClick={() => handleEditClick(hearing)}
                          />
                        </Tooltip>
                        <Tooltip label="Delete Hearing">
                          <IconButton
                            icon={<FaTrash />}
                            aria-label="Delete hearing"
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => handleDeleteClick(hearing)}
                          />
                        </Tooltip>
                      </HStack>
                    </Td>
                  </Tr>
                ))
              ) : (
                <Tr>
                  <Td colSpan={isMobile ? 4 : 7} textAlign="center" py={8}>
                    <VStack spacing={3}>
                      <FaCalendarAlt size="48px" color="#CBD5E0" />
                      <Text color="gray.500">No hearings found matching your filters</Text>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={resetFilters}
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

      {/* Hearing Detail Modal */}
      <Modal isOpen={isDetailOpen} onClose={onDetailClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaCalendarAlt />
              <Text>Hearing Details</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedHearing && (
              <VStack spacing={6} align="stretch">
                {/* Case Information */}
                <Box>
                  <Text fontWeight="bold" mb={3} fontSize="lg">
                    {selectedHearing.caseName}
                  </Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Case ID</Text>
                      <Text fontWeight="medium">{selectedHearing.caseId}</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Hearing ID</Text>
                      <Text fontWeight="medium">{selectedHearing.id}</Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Divider />

                {/* Hearing Details */}
                <Box>
                  <Text fontWeight="bold" mb={3}>Hearing Information</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <HStack mb={2}>
                        <FaClock color="#718096" />
                        <Text fontSize="sm" color="gray.600">Date & Time</Text>
                      </HStack>
                      <Text fontWeight="medium">{formatDateTime(selectedHearing.date)}</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600" mb={2}>Duration</Text>
                      <Text fontWeight="medium">{selectedHearing.duration} minutes</Text>
                    </Box>
                    <Box>
                      <HStack mb={2}>
                        <FaMapMarkerAlt color="#718096" />
                        <Text fontSize="sm" color="gray.600">Courtroom</Text>
                      </HStack>
                      <Text fontWeight="medium">{selectedHearing.courtroom}</Text>
                    </Box>
                    <Box>
                      <HStack mb={2}>
                        <FaGavel color="#718096" />
                        <Text fontSize="sm" color="gray.600">Judge</Text>
                      </HStack>
                      <Text fontWeight="medium">{selectedHearing.judge}</Text>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Divider />

                {/* Case Parties */}
                <Box>
                  <Text fontWeight="bold" mb={3}>Case Parties</Text>
                  <SimpleGrid columns={2} spacing={4}>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Client</Text>
                      <Text fontWeight="medium">{selectedHearing.clientName}</Text>
                    </Box>
                    <Box>
                      <HStack>
                        <FaUserTie color="#718096" />
                        <Box>
                          <Text fontSize="sm" color="gray.600">Attorney</Text>
                          <Text fontWeight="medium">{selectedHearing.attorney}</Text>
                        </Box>
                      </HStack>
                    </Box>
                  </SimpleGrid>
                </Box>

                <Divider />

                {/* Additional Information */}
                <Box>
                  <Text fontWeight="bold" mb={3}>Additional Information</Text>
                  <VStack spacing={3} align="stretch">
                    <Box>
                      <Text fontSize="sm" color="gray.600">Hearing Type</Text>
                      <Badge colorScheme="purple" size="md">
                        {selectedHearing.type}
                      </Badge>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Status</Text>
                      <Tag colorScheme={getStatusColor(selectedHearing.status)} size="md">
                        {selectedHearing.status}
                      </Tag>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Description</Text>
                      <Text>{selectedHearing.description}</Text>
                    </Box>
                    <Box>
                      <Text fontSize="sm" color="gray.600">Notes</Text>
                      <Text fontStyle="italic" color="gray.600">
                        {selectedHearing.notes}
                      </Text>
                    </Box>
                  </VStack>
                </Box>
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
                Edit Hearing
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Add Hearing Modal */}
      <Modal isOpen={isAddOpen} onClose={onAddClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaPlus />
              <Text>Schedule New Hearing</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Stack spacing={4}>
              <SimpleGrid columns={2} spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Case ID</FormLabel>
                  <Input
                    value={newHearing.caseId}
                    onChange={(e) => setNewHearing(prev => ({...prev, caseId: e.target.value}))}
                    placeholder="e.g., C-2023-0456"
                  />
                </FormControl>
                
                <FormControl isRequired>
                  <FormLabel>Case Name</FormLabel>
                  <Input
                    value={newHearing.caseName}
                    onChange={(e) => setNewHearing(prev => ({...prev, caseName: e.target.value}))}
                    placeholder="Case name"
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
                    placeholder="Courtroom number"
                  />
                </FormControl>
                
                <FormControl>
                  <FormLabel>Judge</FormLabel>
                  <Input
                    value={newHearing.judge}
                    onChange={(e) => setNewHearing(prev => ({...prev, judge: e.target.value}))}
                    placeholder="Judge name"
                  />
                </FormControl>
              </SimpleGrid>

              <SimpleGrid columns={2} spacing={4}>
                <FormControl>
                  <FormLabel>Client Name</FormLabel>
                  <Input
                    value={newHearing.clientName}
                    onChange={(e) => setNewHearing(prev => ({...prev, clientName: e.target.value}))}
                    placeholder="Client name"
                  />
                </FormControl>
                
                <FormControl>
                  <FormLabel>Attorney</FormLabel>
                  <Input
                    value={newHearing.attorney}
                    onChange={(e) => setNewHearing(prev => ({...prev, attorney: e.target.value}))}
                    placeholder="Attorney name"
                  />
                </FormControl>
              </SimpleGrid>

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
                  <option value="Pre-trial Conference">Pre-trial Conference</option>
                  <option value="Custody Hearing">Custody Hearing</option>
                  <option value="Arbitration">Arbitration</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea
                  value={newHearing.description}
                  onChange={(e) => setNewHearing(prev => ({...prev, description: e.target.value}))}
                  placeholder="Brief description of the hearing"
                  rows={2}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Notes</FormLabel>
                <Textarea
                  value={newHearing.notes}
                  onChange={(e) => setNewHearing(prev => ({...prev, notes: e.target.value}))}
                  placeholder="Any additional notes or reminders"
                  rows={2}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Status</FormLabel>
                <Select
                  value={newHearing.status}
                  onChange={(e) => setNewHearing(prev => ({...prev, status: e.target.value}))}
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="rescheduled">Rescheduled</option>
                </Select>
              </FormControl>
            </Stack>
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

      {/* Edit Hearing Modal */}
      <Modal isOpen={isEditOpen} onClose={onEditClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaEdit />
              <Text>Edit Hearing</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedHearing && (
              <Stack spacing={4}>
                <SimpleGrid columns={2} spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Case ID</FormLabel>
                    <Input
                      value={selectedHearing.caseId}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, caseId: e.target.value}))}
                    />
                  </FormControl>
                  
                  <FormControl isRequired>
                    <FormLabel>Case Name</FormLabel>
                    <Input
                      value={selectedHearing.caseName}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, caseName: e.target.value}))}
                    />
                  </FormControl>
                </SimpleGrid>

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

                <SimpleGrid columns={2} spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Courtroom</FormLabel>
                    <Input
                      value={selectedHearing.courtroom}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, courtroom: e.target.value}))}
                    />
                  </FormControl>
                  
                  <FormControl>
                    <FormLabel>Judge</FormLabel>
                    <Input
                      value={selectedHearing.judge}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, judge: e.target.value}))}
                    />
                  </FormControl>
                </SimpleGrid>

                <SimpleGrid columns={2} spacing={4}>
                  <FormControl>
                    <FormLabel>Client Name</FormLabel>
                    <Input
                      value={selectedHearing.clientName}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, clientName: e.target.value}))}
                    />
                  </FormControl>
                  
                  <FormControl>
                    <FormLabel>Attorney</FormLabel>
                    <Input
                      value={selectedHearing.attorney}
                      onChange={(e) => setSelectedHearing(prev => ({...prev, attorney: e.target.value}))}
                    />
                  </FormControl>
                </SimpleGrid>

                <FormControl>
                  <FormLabel>Hearing Type</FormLabel>
                  <Select
                    value={selectedHearing.type}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, type: e.target.value}))}
                  >
                    <option value="Motion Hearing">Motion Hearing</option>
                    <option value="Status Conference">Status Conference</option>
                    <option value="Final Hearing">Final Hearing</option>
                    <option value="Appeal Hearing">Appeal Hearing</option>
                    <option value="Trial">Trial</option>
                    <option value="Pre-trial Conference">Pre-trial Conference</option>
                    <option value="Custody Hearing">Custody Hearing</option>
                    <option value="Arbitration">Arbitration</option>
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel>Description</FormLabel>
                  <Textarea
                    value={selectedHearing.description}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, description: e.target.value}))}
                    rows={2}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Notes</FormLabel>
                  <Textarea
                    value={selectedHearing.notes}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, notes: e.target.value}))}
                    rows={2}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Status</FormLabel>
                  <Select
                    value={selectedHearing.status}
                    onChange={(e) => setSelectedHearing(prev => ({...prev, status: e.target.value}))}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="rescheduled">Rescheduled</option>
                  </Select>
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
              Update Hearing
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteOpen} onClose={onDeleteClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack>
              <FaTrash color="#E53E3E" />
              <Text>Delete Hearing</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {selectedHearing && (
              <VStack spacing={4} align="stretch">
                <Text>
                  Are you sure you want to delete this hearing?
                </Text>
                <Box bg="red.50" p={4} borderRadius="md">
                  <Text fontWeight="bold" color="red.600">
                    {selectedHearing.caseName}
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {selectedHearing.caseId} • {formatDateTime(selectedHearing.date)}
                  </Text>
                  <Text fontSize="sm" color="gray.600" mt={1}>
                    {selectedHearing.courtroom} • {selectedHearing.type}
                  </Text>
                </Box>
                <Text fontSize="sm" color="gray.500">
                  This action cannot be undone.
                </Text>
              </VStack>
            )}
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={onDeleteClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="red" 
              leftIcon={<FaTrash />}
              onClick={handleDeleteHearing}
            >
              Delete Hearing
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Advanced Filter Modal */}
      <Modal isOpen={isFilterOpen} onClose={onFilterClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Advanced Filters</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Stack spacing={4}>
              <Box>
                <Text mb={2} fontWeight="medium">Date Range</Text>
                <Flex direction={{ base: 'column', sm: 'row' }} gap={3}>
                  <Box flex={1}>
                    <Text fontSize="sm" mb={1}>From</Text>
                    <Input
                      type="date"
                      value={filters.startDate}
                      onChange={(e) => handleFilterChange('startDate', e.target.value)}
                    />
                  </Box>
                  <Box flex={1}>
                    <Text fontSize="sm" mb={1}>To</Text>
                    <Input
                      type="date"
                      value={filters.endDate}
                      onChange={(e) => handleFilterChange('endDate', e.target.value)}
                    />
                  </Box>
                </Flex>
              </Box>

              <Box>
                <Text mb={2} fontWeight="medium">Hearing Type</Text>
                <Select
                  placeholder="All types"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="Motion Hearing">Motion Hearing</option>
                  <option value="Status Conference">Status Conference</option>
                  <option value="Final Hearing">Final Hearing</option>
                  <option value="Appeal Hearing">Appeal Hearing</option>
                  <option value="Trial">Trial</option>
                  <option value="Pre-trial Conference">Pre-trial Conference</option>
                  <option value="Custody Hearing">Custody Hearing</option>
                  <option value="Arbitration">Arbitration</option>
                </Select>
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

export default HearingCalendar;