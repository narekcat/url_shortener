/**
 * Generate a random short code for URLs
 * @param length Length of the short code (default: 6)
 * @returns Random short code string
 */
export function generateShortCode(length: number = 6): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  return result;
}

/**
 * Generate a more readable short code using pronounceable combinations
 * @param length Length of the short code (default: 6)
 * @returns Readable short code string
 */
export function generateReadableShortCode(length: number = 6): string {
  const consonants = 'bcdfghjklmnpqrstvwxyz';
  const vowels = 'aeiou';
  const numbers = '0123456789';
  
  let result = '';
  
  for (let i = 0; i < length; i++) {
    if (i % 3 === 0) {
      result += consonants.charAt(Math.floor(Math.random() * consonants.length));
    } else if (i % 3 === 1) {
      result += vowels.charAt(Math.floor(Math.random() * vowels.length));
    } else {
      if (Math.random() > 0.7) {
        result += numbers.charAt(Math.floor(Math.random() * numbers.length));
      } else {
        result += consonants.charAt(Math.floor(Math.random() * consonants.length));
      }
    }
  }
  
  return result;
}
