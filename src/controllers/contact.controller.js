import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import contactService from '../services/contact.service.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function readHeaderText(value) {
  return readText(value)
    .split('')
    .filter((character) => {
      const code = character.charCodeAt(0);
      return code >= 32 && code !== 127;
    })
    .join('')
    .replace(/\s+/g, ' ');
}

function validateMessage(body) {
  const input =
    body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const message = {
    name: readHeaderText(input.name),
    email: readText(input.email),
    subject: readHeaderText(input.subject),
    message: readText(input.message),
    website: readText(input.website),
  };
  const errors = [];

  if (message.name.length < 2 || message.name.length > 100) {
    errors.push({ field: 'name', message: 'Name must be between 2 and 100 characters.' });
  }
  if (message.email.length > 254 || !EMAIL_PATTERN.test(message.email)) {
    errors.push({ field: 'email', message: 'Enter a valid email address.' });
  }
  if (message.subject.length < 3 || message.subject.length > 120) {
    errors.push({ field: 'subject', message: 'Subject must be between 3 and 120 characters.' });
  }
  if (message.message.length < 10 || message.message.length > 5000) {
    errors.push({ field: 'message', message: 'Message must be between 10 and 5000 characters.' });
  }

  if (errors.length > 0) {
    throw ApiError.validationError(errors, 'Please review your message and try again.');
  }

  return message;
}

export const submitContactMessage = asyncHandler(async (req, res) => {
  const message = validateMessage(req.body);

  // The honeypot is intentionally silent so bots cannot learn how it works.
  if (message.website) {
    return ApiResponse.created(res, { submitted: true }, 'Thanks for reaching out.');
  }

  await contactService.sendContactMessage(message);
  return ApiResponse.created(
    res,
    { submitted: true },
    'Thanks for reaching out. I’ll get back to you soon.'
  );
});

export default { submitContactMessage };
