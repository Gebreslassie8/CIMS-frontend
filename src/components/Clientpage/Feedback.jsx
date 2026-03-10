import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { 
  Mail, 
  User, 
  BookOpen, 
  MessageSquare, 
  Star, 
  Send, 
  CheckCircle2, 
  AlertTriangle,
  Smile,
  Frown,
  Meh,
  Shield,
  Lock,
  Eye,
  EyeOff,
  MessageSquare as FeedbackIcon
} from 'lucide-react';
import ReusableForm from '../../forms/ReusableForm'; // Your reusable form component
import Colors from '../../stayles/Colors';

function Feedback() {
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [characterCount, setCharacterCount] = useState(0);

  // Validation schema
  const validationSchema = Yup.object({
    category: Yup.string().required('Category is required'),
    title: Yup.string().max(100, 'Title must be 100 characters or less'),
    rating: Yup.number()
      .min(1, 'Please select a rating')
      .max(5, 'Rating must be between 1 and 5')
      .required('Rating is required'),
    message: Yup.string()
      .min(10, 'Feedback must be at least 10 characters')
      .max(1000, 'Feedback must be 1000 characters or less')
      .required('Feedback message is required'),
    clientName: Yup.string().when('isAnonymous', {
      is: false,
      then: (schema) => schema.required('Name is required when not anonymous'),
    }),
    clientEmail: Yup.string()
      .email('Invalid email address')
      .when('isAnonymous', {
        is: false,
        then: (schema) => schema.required('Email is required when not anonymous'),
      }),
    allowFollowUp: Yup.boolean(),
    isAnonymous: Yup.boolean(),
  });

  // Initial values
  const initialValues = {
    category: 'general',
    title: '',
    rating: 0,
    message: '',
    clientName: '',
    clientEmail: '',
    allowFollowUp: true,
    isAnonymous: false,
  };

  // Form fields configuration
  const formFields = [
    {
      name: 'category',
      label: 'Feedback Category',
      type: 'select',
      options: [
        { value: 'general', label: 'General Feedback' },
        { value: 'service', label: 'Service Quality' },
        { value: 'staff', label: 'Court Staff' },
        { value: 'facility', label: 'Facilities & Environment' },
        { value: 'process', label: 'Court Processes' },
        { value: 'technology', label: 'Technology Systems' },
        { value: 'other', label: 'Other' },
      ],
    },
    {
      name: 'title',
      label: 'Brief Title (Optional)',
      type: 'text',
      placeholder: 'Summarize your feedback in one line',
    },
    {
      name: 'clientName',
      label: 'Your Name',
      type: 'text',
      placeholder: 'Enter your full name',
    },
    {
      name: 'clientEmail',
      label: 'Your Email',
      type: 'email',
      placeholder: 'your.email@example.com',
    },
  ];

  // Custom star rating component
  const StarRatingField = ({ formik }) => {
    return (
      <div className="flex flex-col">
        <label className="font-normal font-[sans-serif] text-base mb-3" style={{ color: Colors.smokyGray }}>
          <div className="flex items-center gap-2">
            <Star size={16} />
            Overall Rating <span style={{ color: Colors.red }}>*</span>
          </div>
        </label>
        
        <div className="mb-4">
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((starValue) => (
              <button
                key={starValue}
                type="button"
                onClick={() => {
                  formik.setFieldValue('rating', starValue);
                  
                  // Auto-set sentiment based on rating
                  let sentiment = '';
                  if (starValue >= 4) sentiment = 'very_satisfied';
                  else if (starValue >= 3) sentiment = 'satisfied';
                  else if (starValue >= 2) sentiment = 'neutral';
                  else if (starValue >= 1) sentiment = 'dissatisfied';
                  else sentiment = 'very_dissatisfied';
                  
                  formik.setFieldValue('sentiment', sentiment);
                }}
                className="p-1 transition-transform hover:scale-110"
                style={{ color: starValue <= formik.values.rating ? Colors.deepTeal : Colors.lightGray }}
              >
                <Star
                  size={28}
                  fill={starValue <= formik.values.rating ? Colors.deepTeal : "none"}
                  color={starValue <= formik.values.rating ? Colors.deepTeal : Colors.lightGray}
                  className="transition-colors"
                />
              </button>
            ))}
            <span className="ml-3 text-lg font-bold" style={{ color: Colors.deepBlue }}>
              {formik.values.rating > 0 ? `${formik.values.rating.toFixed(1)} / 5.0` : 'Rate your experience'}
            </span>
            {formik.values.rating > 0 && (
              <span className="ml-2">
                {getSentimentIcon(formik.values.rating)}
              </span>
            )}
          </div>
          
          <div className="flex justify-between text-xs mt-1" style={{ color: Colors.smokyGray }}>
            <span>Poor</span>
            <span>Fair</span>
            <span>Good</span>
            <span>Very Good</span>
            <span>Excellent</span>
          </div>
        </div>
        
        {formik.touched.rating && formik.errors.rating && (
          <span className="text-red-500">{formik.errors.rating}</span>
        )}
      </div>
    );
  };

  // Custom message textarea component
  const MessageField = ({ formik }) => {
    return (
      <div className="flex flex-col">
        <label className="font-normal font-[sans-serif] text-base mb-2" style={{ color: Colors.smokyGray }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare size={16} />
              Detailed Feedback <span style={{ color: Colors.red }}>*</span>
            </div>
            <span className="text-xs font-normal" style={{ color: Colors.smokyGray }}>
              {formik.values.message.length}/1000 characters
            </span>
          </div>
        </label>
        
        <textarea
          name="message"
          placeholder="Please share the details of your experience. Be specific about what went well or what could be improved..."
          value={formik.values.message}
          onChange={(e) => {
            formik.handleChange(e);
            setCharacterCount(e.target.value.length);
          }}
          onBlur={formik.handleBlur}
          rows="6"
          maxLength={1000}
          className="border p-2 rounded-xl w-full resize-none"
          style={{ 
            backgroundColor: Colors.lightGray, 
            color: Colors.gray,
            minHeight: '150px'
          }}
        />
        
        <div className="flex justify-between mt-2">
          <div className="text-xs" style={{ color: Colors.smokyGray }}>
            Be specific and constructive in your feedback
          </div>
          <div className={`text-xs ${
            formik.values.message.length > 800 ? 'text-red-500' : ''
          }`} style={{ color: formik.values.message.length > 800 ? Colors.red : Colors.smokyGray }}>
            {1000 - formik.values.message.length} characters remaining
          </div>
        </div>
        
        {formik.touched.message && formik.errors.message && (
          <span className="text-red-500">{formik.errors.message}</span>
        )}
      </div>
    );
  };

  // Get sentiment icon
  const getSentimentIcon = (rating) => {
    if (rating >= 4) return <Smile size={20} style={{ color: Colors.deepTeal }} />;
    if (rating >= 3) return <Meh size={20} style={{ color: Colors.skyTeal }} />;
    return <Frown size={20} style={{ color: Colors.red }} />;
  };

  // Handle form submission
  const handleSubmit = async (values, { resetForm }) => {
    setSubmissionStatus('loading');

    try {
      console.log('Submitting feedback:', values);
      
      // Add submission timestamp
      const submissionData = {
        ...values,
        submittedAt: new Date().toISOString(),
        referenceId: `FB-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      setSubmissionStatus('success');
      resetForm();
      setCharacterCount(0);
      setIsAnonymous(false);
      
    } catch (error) {
      setSubmissionStatus('error');
      console.error('Error submitting feedback:', error);
    }
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8 font-inter" style={{ backgroundColor: Colors.backgroundColor }}>
      <header className="mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-full" style={{ backgroundColor: Colors.lightTealShade }}>
              <FeedbackIcon size={24} style={{ color: Colors.deepTeal }} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold" style={{ color: Colors.deepBlue }}>
                Court Feedback Portal
              </h1>
              <p className="text-base mt-1" style={{ color: Colors.smokyGray }}>
                Your feedback helps us improve justice services
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Information Card */}
        <div className="mb-6 p-4 rounded-xl border" style={{ 
          backgroundColor: Colors.lightTealShade,
          borderColor: Colors.lightTeal
        }}>
          <div className="flex items-start gap-3">
            <InfoIcon size={20} style={{ color: Colors.deepTeal, flexShrink: 0, marginTop: 2 }} />
            <div>
              <p className="font-medium text-sm mb-1" style={{ color: Colors.deepTeal }}>
                Confidential & Secure
              </p>
              <p className="text-xs" style={{ color: Colors.smokyGray }}>
                All feedback is encrypted and reviewed anonymously by the Court Improvement Committee.
                Your identity is protected under Ethiopian Court Privacy Law.
              </p>
            </div>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-xl border p-6 md:p-8" style={{ borderColor: Colors.lightGray }}>
          {/* Privacy Toggle */}
          <div className="p-4 rounded-lg border mb-6" style={{ 
            borderColor: Colors.lightGray,
            backgroundColor: Colors.backgroundColor 
          }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isAnonymous ? (
                  <>
                    <EyeOff size={20} style={{ color: Colors.deepTeal }} />
                    <div>
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>Submit Anonymously</div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>
                        Your name and email will not be recorded
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Eye size={20} style={{ color: Colors.deepTeal }} />
                    <div>
                      <div className="font-medium" style={{ color: Colors.deepBlue }}>Submit with Your Information</div>
                      <div className="text-xs" style={{ color: Colors.smokyGray }}>
                        Court may contact you for follow-up if needed
                      </div>
                    </div>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsAnonymous(!isAnonymous)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
                style={{ backgroundColor: isAnonymous ? Colors.deepTeal : Colors.mediumGray }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnonymous ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Reusable Form */}
          <ReusableForm
            id="feedback-form"
            fields={isAnonymous ? 
              formFields.filter(field => !['clientName', 'clientEmail'].includes(field.name)) 
              : formFields
            }
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            render={(formik) => (
              <>
                {/* Custom Star Rating Field */}
                <StarRatingField formik={formik} />
                
                {/* Custom Message Field */}
                <MessageField formik={formik} />
                
                {/* Follow-up Permission */}
                <div className="flex items-start gap-3 p-3 rounded-lg border"
                  style={{ borderColor: Colors.lightGray, backgroundColor: Colors.backgroundColor }}>
                  <input
                    type="checkbox"
                    id="allowFollowUp"
                    checked={formik.values.allowFollowUp}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    name="allowFollowUp"
                    style={{ 
                      accentColor: Colors.deepTeal,
                      marginTop: '0.25rem'
                    }}
                  />
                  <div>
                    <label htmlFor="allowFollowUp" className="font-medium block mb-1" style={{ color: Colors.deepBlue }}>
                      Allow follow-up contact
                    </label>
                    <p className="text-xs" style={{ color: Colors.smokyGray }}>
                      Court administrators may contact you for additional information about your feedback.
                    </p>
                  </div>
                </div>

                {/* Hidden field for anonymous submission */}
                <input type="hidden" name="isAnonymous" value={isAnonymous} />

                {/* Security Note */}
                <div className="flex items-center gap-2 text-xs p-3 rounded-lg mb-6"
                  style={{ backgroundColor: Colors.lightTealShade }}>
                  <Shield size={14} style={{ color: Colors.deepTeal }} />
                  <span style={{ color: Colors.smokyGray }}>
                    <span className="font-medium" style={{ color: Colors.deepTeal }}>Secure Submission:</span> 
                    Encrypted connection • Data protected under Ethiopian Law
                  </span>
                </div>

                {/* Submission Button */}
                <button
                  type="submit"
                  disabled={submissionStatus === 'loading' || !formik.isValid}
                  className="w-full flex justify-center items-center py-3 px-6 rounded-lg text-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: submissionStatus === 'loading' ? Colors.skyTeal : Colors.deepTeal,
                    color: Colors.white
                  }}
                  onMouseOver={(e) => {
                    if (submissionStatus !== 'loading' && formik.isValid) {
                      e.currentTarget.style.backgroundColor = Colors.skyTeal;
                    }
                  }}
                  onMouseOut={(e) => {
                    if (submissionStatus !== 'loading' && formik.isValid) {
                      e.currentTarget.style.backgroundColor = Colors.deepTeal;
                    }
                  }}
                >
                  {submissionStatus === 'loading' ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      Submit Feedback
                    </>
                  )}
                </button>

                {/* Submission Status Message */}
                {submissionStatus === 'success' && (
                  <div className="mt-4 p-4 rounded-lg flex items-center gap-3 animate-fade-in"
                    style={{ 
                      backgroundColor: Colors.lightTealShade,
                      border: `1px solid ${Colors.lightTeal}`
                    }}>
                    <CheckCircle2 size={24} style={{ color: Colors.deepTeal }} />
                    <div>
                      <div className="font-medium" style={{ color: Colors.deepTeal }}>Thank You for Your Feedback!</div>
                      <div className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                        Your feedback has been submitted successfully and will be reviewed by the Court Improvement Committee.
                      </div>
                    </div>
                  </div>
                )}
                
                {submissionStatus === 'error' && (
                  <div className="mt-4 p-4 rounded-lg flex items-center gap-3 animate-fade-in"
                    style={{ 
                      backgroundColor: '#FEF2F2',
                      border: `1px solid #FCA5A5`
                    }}>
                    <AlertTriangle size={24} style={{ color: Colors.red }} />
                    <div>
                      <div className="font-medium" style={{ color: Colors.red }}>Submission Error</div>
                      <div className="text-sm mt-1" style={{ color: Colors.smokyGray }}>
                        Please check all required fields and try again. Ensure you've provided a rating and feedback message.
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          />
        </div>

        {/* Feedback Statistics */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border text-center"
            style={{ borderColor: Colors.lightGray }}>
            <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>24-48h</div>
            <div className="text-xs" style={{ color: Colors.smokyGray }}>Initial Response Time</div>
          </div>
          
          <div className="bg-white p-4 rounded-xl border text-center"
            style={{ borderColor: Colors.lightGray }}>
            <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>100%</div>
            <div className="text-xs" style={{ color: Colors.smokyGray }}>Reviewed by Committee</div>
          </div>
          
          <div className="bg-white p-4 rounded-xl border text-center"
            style={{ borderColor: Colors.lightGray }}>
            <div className="text-2xl font-bold mb-1" style={{ color: Colors.deepTeal }}>32</div>
            <div className="text-xs" style={{ color: Colors.smokyGray }}>Improvements This Year</div>
          </div>
        </div>

     
      </main>
    </div>
  );
}

// Custom Info Icon component
const InfoIcon = ({ size, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

export default Feedback;