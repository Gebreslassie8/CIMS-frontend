import React, { useState } from 'react';
import { 
  Calendar,
  Clock,
  User,
  Search,
  Filter,
  Save,
  X,
  ChevronRight,
  AlertCircle,
  Users,
  FileText,
  MapPin,
  Mail,
  Phone,
  CalendarDays,
  CheckCircle
} from 'lucide-react';

const GiveAppointment = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [appointmentForm, setAppointmentForm] = useState({
    date: '',
    time: '',
    duration: '1 hour',
    purpose: '',
    caseReference: '',
    hearingType: 'Regular Hearing',
    location: 'Court Room 1',
    notes: '',
    notifyClient: true,
    notifyAdvocate: true
  });

  // Mock clients data
  const clients = [
    {
      id: 1,
      name: 'John Doe',
      type: 'Accused',
      caseNumber: 'CR-2024-001',
      phone: '+251 911 234 567',
      email: 'john.doe@email.com',
      advocate: 'Adv. Michael Johnson',
      nextHearing: '2024-02-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Robert Smith',
      type: 'Plaintiff',
      caseNumber: 'CV-2024-045',
      phone: '+251 922 345 678',
      email: 'robert.smith@email.com',
      advocate: 'Adv. Sarah Williams',
      nextHearing: '2024-02-20',
      status: 'Active'
    },
    {
      id: 3,
      name: 'David Anderson',
      type: 'Petitioner',
      caseNumber: 'FL-2024-023',
      phone: '+251 933 456 789',
      email: 'david.anderson@email.com',
      advocate: 'Adv. James Miller',
      nextHearing: '2024-02-10',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      type: 'Beneficiary',
      caseNumber: 'PR-2024-019',
      phone: '+251 944 567 890',
      email: 'emma.wilson@email.com',
      advocate: 'Adv. Lisa Brown',
      nextHearing: '2024-02-25',
      status: 'Pending'
    },
    {
      id: 5,
      name: 'Thomas Brown',
      type: 'Accused',
      caseNumber: 'CR-2024-012',
      phone: '+251 955 678 901',
      email: 'thomas.brown@email.com',
      advocate: 'Adv. Michael Davis',
      nextHearing: '2024-02-18',
      status: 'Active'
    }
  ];

  // Time slots
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  // Duration options
  const durationOptions = [
    '30 minutes', '1 hour', '1.5 hours', '2 hours', 
    '2.5 hours', '3 hours', 'Half day', 'Full day'
  ];

  // Hearing types
  const hearingTypes = [
    'Regular Hearing', 'Bail Hearing', 'Sentencing', 
    'Case Management', 'Evidence Hearing', 'Witness Examination',
    'Final Arguments', 'Judgment Pronouncement'
  ];

  // Court locations
  const locations = [
    'Court Room 1', 'Court Room 2', 'Court Room 3', 
    'Judge\'s Chamber', 'Conference Room', 'Mediation Room'
  ];

  // Filter clients
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm)
  );

  // Handle client selection
  const handleClientSelect = (client) => {
    setSelectedClient(client);
    setAppointmentForm(prev => ({
      ...prev,
      caseReference: client.caseNumber
    }));
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAppointmentForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Clear form
  const clearForm = () => {
    setSelectedClient(null);
    setAppointmentForm({
      date: '',
      time: '',
      duration: '1 hour',
      purpose: '',
      caseReference: '',
      hearingType: 'Regular Hearing',
      location: 'Court Room 1',
      notes: '',
      notifyClient: true,
      notifyAdvocate: true
    });
  };

  // Submit appointment
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedClient) {
      alert('Please select a client first');
      return;
    }

    if (!appointmentForm.date || !appointmentForm.time) {
      alert('Please select date and time');
      return;
    }

    // In a real app, you would send this to your backend
    console.log('Appointment submitted:', {
      client: selectedClient,
      appointment: appointmentForm
    });

    alert('Appointment scheduled successfully!');
    
    // Clear form after submission
    clearForm();
  };

  // Check if time slot is available (mock function)
  const isTimeSlotAvailable = (date, time) => {
    // In a real app, you would check against existing appointments
    const mockBusySlots = ['2024-02-15-10:00', '2024-02-15-02:30'];
    return !mockBusySlots.includes(`${date}-${time}`);
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Schedule Appointment</h1>
            <p className="text-gray-600 mt-1">Schedule hearings and appointments for clients</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={clearForm}
              className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-50"
            >
              <X size={18} className="mr-2" />
              Clear
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Calendar size={18} className="mr-2" />
              View Calendar
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Client Selection */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Users className="mr-2" size={20} />
              Select Client
            </h2>
            
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, case number, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Clients List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredClients.map((client) => (
                <div
                  key={client.id}
                  onClick={() => handleClientSelect(client)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedClient?.id === client.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          client.type === 'Accused' ? 'bg-red-100 text-red-800' :
                          client.type === 'Plaintiff' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {client.type}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          client.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {client.status}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-800">{client.name}</h3>
                      <p className="text-sm text-gray-600">{client.caseNumber}</p>
                      
                      <div className="flex items-center text-sm text-gray-500 mt-2">
                        <Phone size={14} className="mr-1" />
                        <span>{client.phone}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Calendar size={14} className="mr-1" />
                        <span>Next hearing: {new Date(client.nextHearing).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-400" />
                  </div>
                </div>
              ))}
            </div>

            {/* No Clients */}
            {filteredClients.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <User size={32} className="mx-auto mb-2 opacity-50" />
                <p>No clients found</p>
              </div>
            )}
          </div>

          {/* Selected Client Info */}
          {selectedClient && (
            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <User className="mr-2" size={20} />
                Client Information
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="font-bold text-blue-600">
                      {selectedClient.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{selectedClient.name}</h3>
                    <p className="text-sm text-gray-600">{selectedClient.type}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <FileText size={16} className="text-gray-400 mr-3" />
                    <div>
                      <div className="text-sm text-gray-500">Case Number</div>
                      <div className="font-medium">{selectedClient.caseNumber}</div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Phone size={16} className="text-gray-400 mr-3" />
                    <div>
                      <div className="text-sm text-gray-500">Phone</div>
                      <div className="font-medium">{selectedClient.phone}</div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Mail size={16} className="text-gray-400 mr-3" />
                    <div>
                      <div className="text-sm text-gray-500">Email</div>
                      <div className="font-medium">{selectedClient.email}</div>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Users size={16} className="text-gray-400 mr-3" />
                    <div>
                      <div className="text-sm text-gray-500">Advocate</div>
                      <div className="font-medium">{selectedClient.advocate}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Appointment Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border">
            <h2 className="text-lg font-semibold mb-6 flex items-center">
              <Calendar className="mr-2" size={20} />
              Appointment Details
            </h2>

            {/* Client Selection Alert */}
            {!selectedClient && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle size={20} className="text-yellow-600 mr-3" />
                  <div>
                    <p className="font-medium text-yellow-800">No client selected</p>
                    <p className="text-sm text-yellow-700 mt-1">
                      Please select a client from the left panel to schedule an appointment
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Appointment Form */}
            {selectedClient && (
              <div className="space-y-6">
                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Appointment Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="date"
                        name="date"
                        value={appointmentForm.date}
                        onChange={handleInputChange}
                        min={today}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration *
                    </label>
                    <select
                      name="duration"
                      value={appointmentForm.duration}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      {durationOptions.map((duration, index) => (
                        <option key={index} value={duration}>{duration}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Time Slot *
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                    {timeSlots.map((time, index) => {
                      const isAvailable = appointmentForm.date 
                        ? isTimeSlotAvailable(appointmentForm.date, time)
                        : true;
                      
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setAppointmentForm(prev => ({ ...prev, time }))}
                          className={`p-3 border rounded-lg text-center transition-all ${
                            appointmentForm.time === time
                              ? 'bg-blue-600 text-white border-blue-600'
                              : isAvailable
                                ? 'bg-white hover:bg-blue-50 border-gray-300'
                                : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                          }`}
                          disabled={!isAvailable}
                        >
                          <Clock size={16} className="inline mr-1" />
                          {time}
                          {!isAvailable && (
                            <span className="block text-xs mt-1 text-gray-500">Booked</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {appointmentForm.time && (
                    <p className="text-sm text-green-600 mt-2 flex items-center">
                      <CheckCircle size={16} className="mr-1" />
                      Selected: {appointmentForm.time}
                    </p>
                  )}
                </div>

                {/* Hearing Type and Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hearing Type *
                    </label>
                    <select
                      name="hearingType"
                      value={appointmentForm.hearingType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      {hearingTypes.map((type, index) => (
                        <option key={index} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <select
                        name="location"
                        value={appointmentForm.location}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      >
                        {locations.map((location, index) => (
                          <option key={index} value={location}>{location}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Purpose */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purpose / Agenda *
                  </label>
                  <textarea
                    name="purpose"
                    value={appointmentForm.purpose}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Enter the purpose of this hearing/appointment..."
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Brief description of what will be discussed or decided
                  </p>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={appointmentForm.notes}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Any special instructions or additional information..."
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Notifications */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-700 mb-3">Notifications</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="notifyClient"
                        checked={appointmentForm.notifyClient}
                        onChange={handleInputChange}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        Send notification to client ({selectedClient.email})
                      </span>
                    </label>
                    
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="notifyAdvocate"
                        checked={appointmentForm.notifyAdvocate}
                        onChange={handleInputChange}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        Send notification to advocate ({selectedClient.advocate})
                      </span>
                    </label>
                  </div>
                </div>

                {/* Appointment Summary */}
                {appointmentForm.date && appointmentForm.time && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Appointment Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-blue-700">Date & Time</div>
                        <div className="font-medium">
                          {new Date(appointmentForm.date).toLocaleDateString()} at {appointmentForm.time}
                        </div>
                      </div>
                      <div>
                        <div className="text-blue-700">Duration</div>
                        <div className="font-medium">{appointmentForm.duration}</div>
                      </div>
                      <div>
                        <div className="text-blue-700">Location</div>
                        <div className="font-medium">{appointmentForm.location}</div>
                      </div>
                      <div>
                        <div className="text-blue-700">Hearing Type</div>
                        <div className="font-medium">{appointmentForm.hearingType}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-6 border-t">
                  <button
                    type="submit"
                    disabled={!appointmentForm.date || !appointmentForm.time}
                    className={`w-full flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors ${
                      appointmentForm.date && appointmentForm.time
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Save size={20} className="mr-2" />
                    Schedule Appointment
                  </button>
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    This appointment will be added to the court calendar
                  </p>
                </div>
              </div>
            )}
          </form>

          {/* Quick Schedule Tips */}
          {!selectedClient && (
            <div className="mt-6 bg-white p-6 rounded-xl shadow-sm border">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                <CalendarDays size={20} className="mr-2 text-blue-600" />
                Quick Schedule Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <ChevronRight size={16} className="text-green-500 mr-2 mt-0.5" />
                  Select a client from the left panel to begin scheduling
                </li>
                <li className="flex items-start">
                  <ChevronRight size={16} className="text-green-500 mr-2 mt-0.5" />
                  Check the court calendar for availability before scheduling
                </li>
                <li className="flex items-start">
                  <ChevronRight size={16} className="text-green-500 mr-2 mt-0.5" />
                  Always notify both client and advocate when scheduling hearings
                </li>
                <li className="flex items-start">
                  <ChevronRight size={16} className="text-green-500 mr-2 mt-0.5" />
                  Book longer durations for complex cases or multiple witnesses
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GiveAppointment;