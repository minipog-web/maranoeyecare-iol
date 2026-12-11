export interface ConsultationBooking {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredContact: 'email' | 'phone' | 'text' | string;
  location: string;
  lens: string;
  message?: string;
  quizResult?: string;
  gclid?: string;
  wbraid?: string;
  gbraid?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage?: string;
  referrer?: string;
}

export interface ValidateBookingOptions {
  requireEmail?: boolean;
  requireLastName?: boolean;
}

export function validateConsultationBooking(
  data: Partial<ConsultationBooking>,
  options: ValidateBookingOptions = {}
): Record<string, string> {
  const { requireEmail = true, requireLastName = true } = options;
  const errors: Record<string, string> = {};

  const firstName = (data.firstName || '').trim();
  if (!firstName) {
    errors.firstName = 'Please enter your first name.';
  } else if (firstName.length > 50) {
    errors.firstName = 'First name must be 50 characters or fewer.';
  } else if (!/^[\p{L}\s'-]+$/u.test(firstName)) {
    errors.firstName = 'Please use letters, spaces, hyphens, or apostrophes only.';
  }

  const lastName = (data.lastName || '').trim();
  if (!lastName) {
    if (requireLastName) {
      errors.lastName = 'Please enter your last name.';
    }
  } else if (lastName.length > 50) {
    errors.lastName = 'Last name must be 50 characters or fewer.';
  } else if (!/^[\p{L}\s'-]+$/u.test(lastName)) {
    errors.lastName = 'Please use letters, spaces, hyphens, or apostrophes only.';
  }

  const email = (data.email || '').trim();
  if (!email) {
    if (requireEmail) {
      errors.email = 'Please enter your email address.';
    }
  } else if (email.length > 100) {
    errors.email = 'Email address must be 100 characters or fewer.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@example.com).';
  }

  const phone = (data.phone || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter a phone number where we can reach you.';
  } else if (phone.length > 25) {
    errors.phone = 'Phone number must be 25 characters or fewer.';
  } else if (!/^[\d\s()+-]{7,25}$/.test(phone) || phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number (e.g., 973-555-0123).';
  }

  const location = (data.location || '').trim();
  if (!location) {
    errors.location = 'Please choose Livingston, Denville, or Newark.';
  }

  if (data.preferredContact && !['email', 'phone', 'text'].includes(data.preferredContact)) {
    errors.preferredContact = 'Please select a valid contact method.';
  }

  if (data.message && data.message.trim().length > 1000) {
    errors.message = 'Your message is too long (maximum 1,000 characters).';
  }

  return errors;
}
