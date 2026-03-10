import React, { useState } from 'react';
import { Calendar, Clock, Users, FileText } from 'lucide-react'; // Icons specific to scheduling

// SchedulingForm Component
const Schedule = () => {
    // State for scheduling fields
    const [appointmentType, setAppointmentType] = useState('');
    const [appointmentDate, setAppointmentDate] = useState('');
    const [appointmentTime, setAppointmentTime] = useState('');
    const [duration, setDuration] = useState('');
    const [attendees, setAttendees] = useState('');
    const [notes, setNotes] = useState('');

    const [message, setMessage] = useState(''); // For displaying success/error messages
    const [isLoading, setIsLoading] = useState(false); // For loading state

    // Handle form submission for scheduling
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); // Clear previous messages

        setIsLoading(true); // Set loading state

        // Prepare scheduling data for submission
        const schedulingData = {
            appointmentType,
            appointmentDate,
            appointmentTime,
            duration,
            attendees,
            notes,
            createdAt: new Date().toISOString(), // Timestamp for when the schedule was created
        };

        try {
            // This is a placeholder for your backend API call to save scheduling data.
            // Your backend would receive this data and save it to your MySQL database.
            const response = await fetch('/api/save-schedule', { // Replace with your actual backend endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(schedulingData),
            });

            const result = await response.json();

            if (response.ok) {
                setMessage('Schedule saved successfully! (Data sent to backend)');
                // Clear form fields after successful submission
                setAppointmentType('');
                setAppointmentDate('');
                setAppointmentTime('');
                setDuration('');
                setAttendees('');
                setNotes('');
            } else {
                setMessage(`Error: ${result.message || 'Failed to save schedule.'}`);
            }
        } catch (error) {
            console.error('Error saving schedule:', error);
            setMessage(`Network error or unexpected issue: ${error.message}`);
        } finally {
            setIsLoading(false); // End loading state
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md md:max-w-lg lg:max-w-xl mx-auto my-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">CIMS Appointment Scheduling</h2>
            <p className="text-gray-600 mb-8 text-center">Fill out the form below to schedule a new appointment or event.</p>

            <form onSubmit={handleSubmit}>
                {/* Appointment Type */}
                <div className="mb-4 relative">
                    <label htmlFor="appointmentType" className="block text-gray-700 text-sm font-medium mb-2">Appointment Type</label>
                    <div className="relative">
                        <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <select
                            id="appointmentType"
                            name="appointmentType"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out appearance-none"
                            value={appointmentType}
                            onChange={(e) => setAppointmentType(e.target.value)}
                            required
                        >
                            <option value="">Select an appointment type</option>
                            <option value="Court Hearing">Court Hearing</option>
                            <option value="Client Meeting">Client Meeting</option>
                            <option value="Deposition">Deposition</option>
                            <option value="Mediation">Mediation</option>
                            <option value="Other">Other</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                    </div>
                </div>

                {/* Appointment Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="relative">
                        <label htmlFor="appointmentDate" className="block text-gray-700 text-sm font-medium mb-2">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="date"
                                id="appointmentDate"
                                name="appointmentDate"
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={appointmentDate}
                                onChange={(e) => setAppointmentDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="relative">
                        <label htmlFor="appointmentTime" className="block text-gray-700 text-sm font-medium mb-2">Time</label>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="time"
                                id="appointmentTime"
                                name="appointmentTime"
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                                value={appointmentTime}
                                onChange={(e) => setAppointmentTime(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Duration */}
                <div className="mb-4 relative">
                    <label htmlFor="duration" className="block text-gray-700 text-sm font-medium mb-2">Duration (e.g., 1h 30m)</label>
                    <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="duration"
                            name="duration"
                            placeholder="e.g., 1h 30m"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                        />
                    </div>
                </div>

                {/* Attendees */}
                <div className="mb-4 relative">
                    <label htmlFor="attendees" className="block text-gray-700 text-sm font-medium mb-2">Attendees (comma separated emails)</label>
                    <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            id="attendees"
                            name="attendees"
                            placeholder="e.g., person1@example.com, person2@example.com"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={attendees}
                            onChange={(e) => setAttendees(e.target.value)}
                        />
                    </div>
                </div>

                {/* Notes */}
                <div className="relative">
                    <label htmlFor="notes" className="block text-gray-700 text-sm font-medium mb-2">Notes</label>
                    <div className="relative">
                        <FileText className="absolute left-3 top-4 text-gray-400" size={20} />
                        <textarea
                            id="notes"
                            name="notes"
                            placeholder="Any additional notes for the appointment..."
                            rows="3"
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 ease-in-out"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        ></textarea>
                    </div>
                </div>

                {/* Message display */}
                {message && (
                    <div className={`mt-6 p-3 rounded-md text-center ${message.includes('Error') || message.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {message}
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 ease-in-out font-semibold text-lg shadow-md flex items-center justify-center mt-6"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        'Schedule Appointment'
                    )}
                </button>
            </form>
        </div>
    );
};

export default Schedule;
