import { useState, useEffect, useMemo } from 'react';
import {
  Box, Flex, Heading, Text,
  Button, useToast, Skeleton, useBreakpointValue,
  Card, CardHeader, CardBody,
  HStack, VStack, Divider,
  Avatar, Badge, Icon,
  Input, InputGroup, InputLeftElement,
  Modal, ModalOverlay, ModalContent,
  ModalHeader, ModalBody, ModalFooter,
  ModalCloseButton, useDisclosure,
  Tabs, TabList, TabPanel, TabPanels, Tab,
  Table, Thead, Tbody, Tr, Th, Td,
  SimpleGrid,
  Select
} from '@chakra-ui/react';
import {
  FaHistory, FaSearch, FaFileAlt, FaComments,
  FaReceipt, FaStickyNote, FaEnvelope, FaPhoneAlt,
  FaDollarSign, FaGavel, FaPaperclip, FaDownload,
  FaEdit, FaChevronLeft, FaChevronRight, FaRegFilePdf,
  FaCalendarAlt, FaUserTie, FaMapMarkerAlt, FaFilter
} from 'react-icons/fa';

const CaseHistory = () => {
  // Mock data
  const mockCaseHistory = {
    id: 'C-2023-0456',
    caseNumber: '2023-CV-1001',
    title: 'Smith vs. Acme Corporation',
    status: 'active',
    caseType: 'Commercial Litigation',
    client: {
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      address: '123 Business Ave, New York, NY'
    },
    assignedTo: 'Atty. Michael Johnson',
    filingDate: '2023-05-15',
    nextHearing: '2023-08-20',
    judge: 'Hon. Sarah Williams',
    courtroom: 'Courtroom 5A',
    
    timeline: [
      {
        id: 1,
        type: 'filing',
        title: 'Complaint Filed',
        description: 'Initial complaint filed with the court',
        date: '2023-05-15',
        documents: ['Complaint.pdf']
      },
      {
        id: 2,
        type: 'hearing',
        title: 'Initial Conference',
        description: 'Scheduling conference held',
        date: '2023-06-10',
        documents: ['CMC_Minutes.pdf']
      },
      {
        id: 3,
        type: 'document',
        title: 'Discovery Requests',
        description: 'Interrogatories served',
        date: '2023-06-12',
        documents: ['Interrogatories.pdf']
      },
      {
        id: 4,
        type: 'communication',
        title: 'Client Meeting',
        description: 'Strategy discussion with client',
        date: '2023-06-14',
        documents: []
      },
      {
        id: 5,
        type: 'payment',
        title: 'Invoice Payment',
        description: 'Client payment received',
        date: '2023-06-15',
        documents: ['Receipt.pdf']
      },
      {
        id: 6,
        type: 'filing',
        title: 'Motion to Dismiss',
        description: 'Defendant filed motion to dismiss',
        date: '2023-07-01',
        documents: ['Motion_to_Dismiss.pdf']
      },
      {
        id: 7,
        type: 'hearing',
        title: 'Motion Hearing',
        description: 'Hearing on motion to dismiss',
        date: '2023-07-15',
        documents: ['Hearing_Transcript.pdf']
      },
      {
        id: 8,
        type: 'document',
        title: 'Expert Witness Report',
        description: 'Expert witness report submitted',
        date: '2023-07-25',
        documents: ['Expert_Report.pdf']
      }
    ],
    
    documents: [
      { id: 1, name: 'Complaint.pdf', type: 'pdf', date: '2023-05-15', size: '2.4 MB' },
      { id: 2, name: 'Motion.docx', type: 'doc', date: '2023-06-05', size: '1.8 MB' },
      { id: 3, name: 'Expert_Report.pdf', type: 'pdf', date: '2023-06-10', size: '4.2 MB' }
    ],
    
    communications: [
      { id: 1, from: 'John Smith', type: 'email', date: '2023-06-14', message: 'Reviewing discovery responses' },
      { id: 2, from: 'Atty. Johnson', type: 'phone', date: '2023-06-14', message: 'Deposition strategy discussion' }
    ],
    
    billing: [
      { id: 1, date: '2023-06-15', description: 'Legal Services - May 2023', hours: 32.5, amount: 9750, status: 'paid' },
      { id: 2, date: '2023-05-31', description: 'Legal Services - April 2023', hours: 28.0, amount: 8400, status: 'paid' }
    ],
    
    notes: [
      { id: 1, date: '2023-06-14', author: 'Atty. Johnson', content: 'Client prep for depositions' },
      { id: 2, date: '2023-06-10', author: 'Paralegal', content: 'Discovery responses due next week' }
    ]
  };

  // State
  const [caseData, setCaseData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  
  // Modal
  const { isOpen: isNoteOpen, onOpen: onNoteOpen, onClose: onNoteClose } = useDisclosure();
  const [newNote, setNewNote] = useState('');
  
  const toast = useToast();
  const isMobile = useBreakpointValue({ base: true, md: false });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCaseData(mockCaseHistory);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filter and pagination calculations
  const filteredTimeline = useMemo(() => {
    if (!caseData?.timeline) return [];
    
    return caseData.timeline.filter(event => {
      // Apply type filter
      if (filterType !== 'all' && event.type !== filterType) return false;
      
      // Apply search filter
      if (searchTerm && !event.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !event.description.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      
      return true;
    });
  }, [caseData, filterType, searchTerm]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredTimeline.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTimelineItems = filteredTimeline.slice(indexOfFirstItem, indexOfLastItem);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterType, searchTerm]);

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    
    toast({
      title: 'Note Added',
      description: 'Case note has been saved.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    
    setNewNote('');
    onNoteClose();
  };

  const handleDownloadDocument = (docName) => {
    toast({
      title: 'Download Started',
      description: `Downloading ${docName}`,
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
  };

  const handleEditCase = () => {
    toast({
      title: 'Edit Mode',
      description: 'Case details can now be edited',
      status: 'info',
      duration: 2000,
      isClosable: true,
    });
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getEventColor = (type) => {
    const colors = {
      filing: 'blue',
      hearing: 'purple',
      document: 'green',
      communication: 'orange',
      payment: 'teal'
    };
    return colors[type] || 'gray';
  };

  const getEventIcon = (type) => {
    const icons = {
      filing: FaFileAlt,
      hearing: FaGavel,
      document: FaPaperclip,
      communication: FaComments,
      payment: FaDollarSign
    };
    return icons[type] || FaHistory;
  };

  const renderPagination = () => (
    <Flex justify="space-between" align="center" mt={6}>
      <Text fontSize="sm" color="gray.600">
        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredTimeline.length)} of {filteredTimeline.length} entries
      </Text>
      
      <HStack spacing={2}>
        <Button
          size="sm"
          variant="outline"
          leftIcon={<FaChevronLeft />}
          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
          isDisabled={currentPage === 1}
        >
          Previous
        </Button>
        
        {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
          let pageNum;
          if (totalPages <= 3) {
            pageNum = i + 1;
          } else if (currentPage <= 2) {
            pageNum = i + 1;
          } else if (currentPage >= totalPages - 1) {
            pageNum = totalPages - 2 + i;
          } else {
            pageNum = currentPage - 1 + i;
          }
          
          return (
            <Button
              key={pageNum}
              size="sm"
              variant={currentPage === pageNum ? "solid" : "outline"}
              colorScheme={currentPage === pageNum ? "blue" : "gray"}
              onClick={() => setCurrentPage(pageNum)}
            >
              {pageNum}
            </Button>
          );
        })}
        
        <Button
          size="sm"
          variant="outline"
          rightIcon={<FaChevronRight />}
          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
          isDisabled={currentPage === totalPages}
        >
          Next
        </Button>
      </HStack>
    </Flex>
  );

  if (isLoading) {
    return (
      <Box p={6}>
        <Skeleton height="40px" mb={6} borderRadius="md" />
        <Skeleton height="300px" mb={4} borderRadius="md" />
        <Skeleton height="100px" borderRadius="md" />
      </Box>
    );
  }

  return (
    <Box maxW="container.xl" mx="auto" p={{ base: 4, md: 6, lg: 8 }}>
      {/* Header */}
      <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="flex-start" mb={8}>
        <Box mb={{ base: 4, md: 0 }}>
          <Flex align="center" mb={2}>
            <Icon as={FaHistory} color="blue.600" boxSize={6} mr={3} />
            <Heading as="h1" size="xl" color="gray.800" fontWeight="semibold">
              Case History
            </Heading>
          </Flex>
          <Text color="gray.600" fontSize="lg">
            {caseData.title} • {caseData.caseNumber}
          </Text>
        </Box>
        <Button
          leftIcon={<FaEdit />}
          colorScheme="blue"
          variant="outline"
          size="md"
          onClick={handleEditCase}
        >
          Edit Case
        </Button>
      </Flex>

      <Flex direction={{ base: 'column', lg: 'row' }} gap={6}>
        {/* Main Content */}
        <Box flex={1}>
          {/* Search and Filter */}
          <Card shadow="sm" mb={6}>
            <CardBody>
              <Flex direction={{ base: 'column', md: 'row' }} gap={4} align="flex-end">
                <Box flex={1}>
                  <Text fontSize="sm" fontWeight="medium" mb={2} color="gray.700">
                    Search Timeline
                  </Text>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <FaSearch color="gray.400" />
                    </InputLeftElement>
                    <Input
                      placeholder="Search events..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      size="md"
                    />
                  </InputGroup>
                </Box>
                <Box width={{ base: '100%', md: '200px' }}>
                  <Text fontSize="sm" fontWeight="medium" mb={2} color="gray.700">
                    Filter by Type
                  </Text>
                  <Select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    size="md"
                  >
                    <option value="all">All Event Types</option>
                    <option value="filing">Filings</option>
                    <option value="hearing">Hearings</option>
                    <option value="document">Documents</option>
                    <option value="communication">Communications</option>
                    <option value="payment">Payments</option>
                  </Select>
                </Box>
              </Flex>
            </CardBody>
          </Card>

          {/* Timeline */}
          <Card shadow="md" mb={6}>
            <CardHeader borderBottomWidth="1px" pb={4}>
              <Flex justify="space-between" align="center">
                <Heading as="h2" size="md" color="gray.800">
                  Case Timeline
                </Heading>
                <Badge colorScheme="blue" variant="subtle" px={3}>
                  {filteredTimeline.length} Events
                </Badge>
              </Flex>
            </CardHeader>
            <CardBody>
              {currentTimelineItems.length > 0 ? (
                <>
                  <VStack spacing={4} align="stretch">
                    {currentTimelineItems.map((event) => (
                      <Box
                        key={event.id}
                        p={4}
                        borderWidth="1px"
                        borderRadius="lg"
                        borderLeftWidth="4px"
                        borderLeftColor={`${getEventColor(event.type)}.500`}
                        bg="white"
                        _hover={{ shadow: 'sm', borderColor: `${getEventColor(event.type)}.300` }}
                        transition="all 0.2s"
                      >
                        <Flex justify="space-between" align="flex-start" mb={3}>
                          <HStack spacing={3}>
                            <Box
                              p={2}
                              bg={`${getEventColor(event.type)}.50`}
                              borderRadius="md"
                            >
                              <Icon as={getEventIcon(event.type)} color={`${getEventColor(event.type)}.600`} />
                            </Box>
                            <Box>
                              <Text fontWeight="semibold" color="gray.800">
                                {event.title}
                              </Text>
                              <Text fontSize="sm" color="gray.600">
                                {event.description}
                              </Text>
                            </Box>
                          </HStack>
                          <Text fontSize="sm" color="gray.500" fontWeight="medium">
                            {formatDate(event.date)}
                          </Text>
                        </Flex>
                        {event.documents.length > 0 && (
                          <HStack spacing={2}>
                            <Icon as={FaPaperclip} color="gray.400" boxSize={3} />
                            <Text fontSize="sm" color="gray.500">
                              {event.documents.join(', ')}
                            </Text>
                          </HStack>
                        )}
                      </Box>
                    ))}
                  </VStack>
                  
                  {/* Pagination */}
                  {totalPages > 1 && renderPagination()}
                </>
              ) : (
                <Box py={8} textAlign="center">
                  <Text color="gray.500">No timeline events found matching your criteria</Text>
                  {(filterType !== 'all' || searchTerm) && (
                    <Button
                      mt={4}
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setFilterType('all');
                        setSearchTerm('');
                      }}
                    >
                      Clear Filters
                    </Button>
                  )}
                </Box>
              )}
            </CardBody>
          </Card>

          {/* Details Tabs */}
          <Tabs variant="line" colorScheme="blue">
            <TabList>
              <Tab fontWeight="medium">Documents</Tab>
              <Tab fontWeight="medium">Communications</Tab>
              <Tab fontWeight="medium">Billing</Tab>
            </TabList>
            
            <TabPanels>
              {/* Documents Panel */}
              <TabPanel px={0}>
                <VStack spacing={3} align="stretch">
                  {caseData.documents.map(doc => (
                    <Flex
                      key={doc.id}
                      p={4}
                      borderWidth="1px"
                      borderRadius="md"
                      justify="space-between"
                      align="center"
                      bg="white"
                      _hover={{ shadow: 'sm' }}
                    >
                      <HStack spacing={4}>
                        <Box
                          p={2}
                          bg="blue.50"
                          borderRadius="md"
                        >
                          <Icon as={FaRegFilePdf} color="blue.600" />
                        </Box>
                        <Box>
                          <Text fontWeight="medium" color="gray.800">
                            {doc.name}
                          </Text>
                          <Text fontSize="sm" color="gray.500">
                            {formatDate(doc.date)} • {doc.size}
                          </Text>
                        </Box>
                      </HStack>
                      <Button
                        size="sm"
                        leftIcon={<FaDownload />}
                        colorScheme="blue"
                        variant="outline"
                        onClick={() => handleDownloadDocument(doc.name)}
                      >
                        Download
                      </Button>
                    </Flex>
                  ))}
                </VStack>
              </TabPanel>

              {/* Communications Panel */}
              <TabPanel px={0}>
                <VStack spacing={4} align="stretch">
                  {caseData.communications.map(comm => (
                    <Box
                      key={comm.id}
                      p={4}
                      borderWidth="1px"
                      borderRadius="md"
                      bg="white"
                    >
                      <Flex justify="space-between" mb={3}>
                        <Text fontWeight="medium" color="gray.800">{comm.from}</Text>
                        <Text fontSize="sm" color="gray.500">
                          {formatDate(comm.date)}
                        </Text>
                      </Flex>
                      <Text fontSize="sm" color="gray.600" mb={2}>{comm.message}</Text>
                      <Badge colorScheme="blue" variant="subtle">
                        {comm.type}
                      </Badge>
                    </Box>
                  ))}
                </VStack>
              </TabPanel>

              {/* Billing Panel */}
              <TabPanel px={0}>
                <Box overflowX="auto">
                  <Table variant="simple" size="md">
                    <Thead>
                      <Tr>
                        <Th color="gray.600" fontSize="sm">Date</Th>
                        <Th color="gray.600" fontSize="sm">Description</Th>
                        <Th color="gray.600" fontSize="sm" isNumeric>Hours</Th>
                        <Th color="gray.600" fontSize="sm" isNumeric>Amount</Th>
                        <Th color="gray.600" fontSize="sm">Status</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {caseData.billing.map(bill => (
                        <Tr key={bill.id} _hover={{ bg: 'gray.50' }}>
                          <Td fontSize="sm">{formatDate(bill.date)}</Td>
                          <Td fontSize="sm">{bill.description}</Td>
                          <Td fontSize="sm" isNumeric>{bill.hours}</Td>
                          <Td fontSize="sm" isNumeric fontWeight="medium">
                            {formatCurrency(bill.amount)}
                          </Td>
                          <Td>
                            <Badge
                              colorScheme={bill.status === 'paid' ? 'green' : 'yellow'}
                              variant="subtle"
                              px={3}
                              py={1}
                              borderRadius="full"
                            >
                              {bill.status}
                            </Badge>
                          </Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>

        {/* Sidebar */}
        <Box width={{ base: '100%', lg: '380px' }}>
          {/* Case Information */}
          <Card shadow="md" mb={6}>
            <CardHeader borderBottomWidth="1px" pb={4}>
              <Heading as="h3" size="sm" color="gray.800">Case Information</Heading>
            </CardHeader>
            <CardBody>
              <VStack spacing={4} align="stretch">
                <Box>
                  <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">STATUS</Text>
                  <Badge colorScheme="blue" variant="solid" px={3} py={1} borderRadius="full">
                    {caseData.status.toUpperCase()}
                  </Badge>
                </Box>
                
                <Divider />
                
                <Box>
                  <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">CASE TYPE</Text>
                  <Text fontWeight="medium">{caseData.caseType}</Text>
                </Box>
                
                <Box>
                  <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">FILING DATE</Text>
                  <Text fontWeight="medium">{formatDate(caseData.filingDate)}</Text>
                </Box>
                
                {caseData.nextHearing && (
                  <Box>
                    <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">NEXT HEARING</Text>
                    <HStack>
                      <Icon as={FaCalendarAlt} color="orange.500" />
                      <Text fontWeight="medium" color="orange.600">
                        {formatDate(caseData.nextHearing)}
                      </Text>
                    </HStack>
                  </Box>
                )}
                
                <Box>
                  <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">ASSIGNED TO</Text>
                  <HStack>
                    <Icon as={FaUserTie} color="blue.500" />
                    <Text fontWeight="medium">{caseData.assignedTo}</Text>
                  </HStack>
                </Box>
                
                <Divider />
                
                <SimpleGrid columns={2} spacing={4}>
                  <Box>
                    <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">DOCUMENTS</Text>
                    <Text fontWeight="bold" fontSize="lg">{caseData.documents.length}</Text>
                  </Box>
                  <Box>
                    <Text fontSize="xs" color="gray.500" mb={1} fontWeight="medium">TIMELINE EVENTS</Text>
                    <Text fontWeight="bold" fontSize="lg">{filteredTimeline.length}</Text>
                  </Box>
                </SimpleGrid>
              </VStack>
            </CardBody>
          </Card>

          {/* Client Information */}
          <Card shadow="md" mb={6}>
            <CardHeader borderBottomWidth="1px" pb={4}>
              <Heading as="h3" size="sm" color="gray.800">Client Information</Heading>
            </CardHeader>
            <CardBody>
              <VStack spacing={4} align="stretch">
                <HStack spacing={3}>
                  <Avatar name={caseData.client.name} size="md" bg="blue.100" color="blue.600" />
                  <Box>
                    <Text fontWeight="semibold" color="gray.800">{caseData.client.name}</Text>
                    <Text fontSize="sm" color="gray.600">Client</Text>
                  </Box>
                </HStack>
                
                <Divider />
                
                <Box>
                  <HStack mb={3}>
                    <Icon as={FaEnvelope} color="gray.400" />
                    <Text fontSize="sm">{caseData.client.email}</Text>
                  </HStack>
                  <HStack mb={3}>
                    <Icon as={FaPhoneAlt} color="gray.400" />
                    <Text fontSize="sm">{caseData.client.phone}</Text>
                  </HStack>
                  <HStack align="flex-start">
                    <Icon as={FaMapMarkerAlt} color="gray.400" mt={1} />
                    <Text fontSize="sm">{caseData.client.address}</Text>
                  </HStack>
                </Box>
                
                <Divider />
                
                <HStack spacing={3}>
                  <Button leftIcon={<FaEnvelope />} colorScheme="blue" size="sm" flex={1}>
                    Email Client
                  </Button>
                  <Button leftIcon={<FaPhoneAlt />} variant="outline" colorScheme="blue" size="sm" flex={1}>
                    Call Client
                  </Button>
                </HStack>
              </VStack>
            </CardBody>
          </Card>

          {/* Case Notes */}
          <Card shadow="md">
            <CardHeader borderBottomWidth="1px" pb={4}>
              <Flex justify="space-between" align="center">
                <Heading as="h3" size="sm" color="gray.800">Case Notes</Heading>
                <Button
                  size="sm"
                  colorScheme="blue"
                  variant="ghost"
                  onClick={onNoteOpen}
                  leftIcon={<FaStickyNote />}
                >
                  Add
                </Button>
              </Flex>
            </CardHeader>
            <CardBody>
              <VStack spacing={4} align="stretch">
                {caseData.notes.map(note => (
                  <Box
                    key={note.id}
                    p={3}
                    bg="gray.50"
                    borderRadius="md"
                    borderLeftWidth="3px"
                    borderLeftColor="blue.400"
                  >
                    <Text fontSize="sm" color="gray.700" mb={2}>
                      {note.content}
                    </Text>
                    <Flex justify="space-between" fontSize="xs">
                      <Text color="gray.500">{note.author}</Text>
                      <Text color="gray.500">{formatDate(note.date)}</Text>
                    </Flex>
                  </Box>
                ))}
              </VStack>
            </CardBody>
          </Card>
        </Box>
      </Flex>

      {/* Add Note Modal */}
      <Modal isOpen={isNoteOpen} onClose={onNoteClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Case Note</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text mb={4} color="gray.600">
              Add a note to the case history for {caseData.title}
            </Text>
            <Box
              as="textarea"
              width="100%"
              minHeight="150px"
              p={4}
              borderWidth="1px"
              borderRadius="md"
              borderColor="gray.300"
              _focus={{ borderColor: 'blue.500', shadow: 'sm' }}
              placeholder="Enter your note here..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              fontSize="md"
              resize="vertical"
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" mr={3} onClick={onNoteClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleAddNote} isDisabled={!newNote.trim()}>
              Save Note
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default CaseHistory;