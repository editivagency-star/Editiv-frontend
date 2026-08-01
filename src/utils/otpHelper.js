const STORAGE_KEY = "editiv_verified_emails";

/**
 * Get list of verified emails from localStorage
 * @returns {string[]}
 */
export const getVerifiedEmails = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to read verified emails from localStorage", e);
    return [];
  }
};

/**
 * Check if a given email is already verified
 * @param {string} email
 * @returns {boolean}
 */
export const isEmailVerified = (email) => {
  if (!email || typeof email !== "string") return false;
  const cleanEmail = email.trim().toLowerCase();
  const list = getVerifiedEmails();
  return list.includes(cleanEmail);
};

/**
 * Save a newly verified email to localStorage
 * @param {string} email
 */
export const saveVerifiedEmail = (email) => {
  if (!email || typeof email !== "string") return;
  const cleanEmail = email.trim().toLowerCase();
  const list = getVerifiedEmails();

  if (!list.includes(cleanEmail)) {
    list.push(cleanEmail);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Failed to save verified email to localStorage", e);
    }
  }
};
