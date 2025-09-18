import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials', standalone: true })
export class InitialsPipe implements PipeTransform {
  /**
   * @param value The input string.
   * @param max Optional: limit number of initials (e.g., 3).
   * @param skipSmallWords Optional: skip common short words like "of", "the", "and".
   */
 
  
  transform(value: unknown, max?: number, skipSmallWords: boolean = false): string {
    if (value == null) return '';
    const text = String(value).trim();
    if (!text) return '';

    // Treat spaces, hyphens, underscores, dots as separators
    const parts = text.split(/[\s\-_\.]+/).filter(Boolean);

    const smallWords = new Set(['a', 'an', 'and', 'of', 'the', 'in', 'on', 'at', 'for', 'to', 'by', 'with']);
    const initials: string[] = [];

    for (const word of parts) {
      const w = word.trim();
      if (!w) continue;
      if (skipSmallWords && smallWords.has(w.toLowerCase())) continue;

      // Support unicode (emoji, non-latin) first “character”
      const first = Array.from(w)[0];
      if (first) initials.push(first.toUpperCase());
    }

    return typeof max === 'number' && max > 0 ? initials.slice(0, max).join('') : initials.join('');
  }
}
