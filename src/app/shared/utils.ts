import { max } from "rxjs";

export type ParsedVid = { institutionCode: string | null; viewId: string | null };

/**
 * Hide a mat-select control by partial id
 *
 * @param id - the partial id of the <mat-select> element
 */
export function hideMatSelectById(id: string) {
  const selector: string = '[id*="' + id + '"]';
  const matSelect = document.querySelector(selector) as HTMLElement | null;
  if (!matSelect) return;

  // Find the closest Material form-field container
  const formField = matSelect.closest('.mat-mdc-form-field') as HTMLElement | null;
  const target = formField ?? matSelect;

  // Hide
  target.style.display = 'none';

  // Accessibility: reflect hidden state
  target.setAttribute('aria-hidden', 'true');
}

/**
 * Get the currently displayed label from a <mat-select> — no Angular refs required.
 * Works when the panel is closed or open.
 *
 * @param select - a CSS selector or the <mat-select> Element itself
 * @returns label text or null if not found
 */
export function getMatSelectDisplayedLabel(select: string | Element): string | null {
  const el =
    typeof select === 'string'
      ? document.querySelector(select)
      : select;

  if (!el) return null;

  // The label shown in the closed state is rendered here:
  const labelEl = el.querySelector('.mat-mdc-select-value-text');
  return labelEl?.textContent?.trim() || null;
}

/**
 * Parses the institution code and view id from the vid value
 *
 * @param vid - "<prefix>_<institutionCode>:<viewId>"
 * @returns institution code and view id
 */
export function parseVid(vid: string): ParsedVid {
  const [left, viewId] = vid.split(':', 2);
  const [, institutionCode] = left.split('_', 2);
  return { institutionCode, viewId };
}

/**
 * Truncates a string if it exceeds the given max length
 * and removes punctuation, and appends an ellipsis to 
 * indicate truncation.
 *
 * @param str        The input string to truncate.
 * @param maxLength  The maximum allowed length (before ellipsis).
 * @returns          Truncated string with an ellipsis, or the original string.
 */
export function truncateWithEllipsis(str: string, maxLength: number): string {
  const clean = normalizePunctuationToSpaces(str);
  if (clean.length <= maxLength) return clean;

  const nextSpace = clean.indexOf(' ', maxLength);

  if (nextSpace === -1) {
    return clean;
  }

  return clean.slice(0, nextSpace).trimEnd() + '…';
}

/**
 * Replace punctuation with spaces, collapse multiple spaces, and trim ends.
 * Uses Unicode property escapes to target punctuation reliably.
 * @param input      The input string      
 */
function normalizePunctuationToSpaces(input: string): string {
  const withoutPunct = input.replace(/\p{P}+/gu, ' ');
  return withoutPunct.replace(/\s+/g, ' ').trim();
}

/**
 * Finds the closest element to the element supplied containing the search term.
 *
 * @param element - the starting HTMLElement
 * @param string - the string to search for
 * @returns HTMLElement or null if not found
 */
export function findClosestTargetFromElement(element: HTMLElement | null, search: string): HTMLElement | null {
  let current: HTMLElement | null = element;

  while (current && current !== document.body) {
    if (current.classList.contains(search)) {
      return current;
    }

    const found = current.querySelector(search);
    if (found) {
      return found as HTMLElement;
    }

    current = current.parentElement;
  }

  return null;
}  

/**
 * Finds the closest element to the element supplied containing the id.
 *
 * @param element - the starting HTMLElement
 * @param id - the id to search for
 * @returns HTMLElement or null if not found
 */
export function findClosestIdFromElement(element: HTMLElement | null, id: string): HTMLElement | null {
  let current: HTMLElement | null = element;

  while (current && current !== document.body) {
    if (current.id === id ) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
}  

export function findSiblingElement(sibling: HTMLElement | null, search: string): HTMLElement | null {
  let current: HTMLElement | null = sibling;

  if (current) {
    if (current.classList.contains(search)) {
        return current;
      }

    const found = current.querySelector(search);
      if (found) {
        return found as HTMLElement;
      }

    current = current.nextElementSibling as HTMLElement;
  }

  return null;
}  

export function findSiblingElementById(sibling: HTMLElement | null, id: string): HTMLElement | null {
  let current: HTMLElement | null = sibling;

  while (current && current !== document.body) {
    if (current.id === id) {
      return current;
    }

    const found = (current.id === id) ? current : null;
    if (found) {
      return found as HTMLElement;
    }

    current = current.nextElementSibling as HTMLElement;
  }

  return null;
}  

export function findChildElement(parent: HTMLElement | null, search: string): HTMLElement | null {
  let current: HTMLElement | null = parent;
  
  if (current) {
    if (current.className === search || current.classList.contains(search)) {
      return current;
      }

    const found = current.querySelector(search);
      if (found) {
        return found as HTMLElement;
      }

    if (current.children) {
      for (let i = 0; i < current.children.length; i++) {
        const foundChild = findChildElement(current.children[i] as HTMLElement, search);
        if (foundChild != null) {
          return foundChild;
          }
        }
      }
    }

  return null;
}  

export function findTagAmongChildElements(parent: HTMLElement | null, tagName: string): HTMLElement | null {
  if (parent) {
    if (parent.tagName.toLowerCase() === tagName) {
      return parent;
      }

    if (parent.children) {
      for (let i = 0; i < parent.children.length; i++) {
        const foundChild = findTagAmongChildElements(parent.children[i] as HTMLElement, tagName);
        if (foundChild != null && foundChild.tagName.toLowerCase() === tagName) {
          return foundChild;
          }
        }
      }
    }

  return null;
}  

export function doesChildElementWithInnerHTMLExist(parent: HTMLElement | null, search: string): Boolean {
  if (parent) {
    //console.log("parent.innerHTML: ", parent.innerHTML);
    if (parent.innerHTML.includes(search)) {
      return true;
      }

    if (parent.children) {
      for (let i = 0; i < parent.children.length; i++) {
        const found = doesChildElementWithInnerHTMLExist(parent.children[i] as HTMLElement, search);
        if (found === true)
          return true;
        }
      }
    } 

  return false;
}
