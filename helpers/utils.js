import {Selector, t} from 'testcafe';

/**
 * Remove special characters from a string, leaving only letters, digits and spaces.
 * @param {string} value - the input string
 * @returns {string} cleaned string
 */
export function cleanString(value) {
    if (typeof value !== 'string') return '';
    // strip out anything that is not alphanumeric or space
    return value.replace(/[^a-zA-Z0-9 ]/g, '');
}

export function cleanPriceString(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/\$/g, '').trim();
}

/**
 * Return the number of child elements matching a selector.
 * @param {Selector} selector - TestCafe Selector for the collection
 * @returns {Promise<number>} item count
 */
export async function getTotalItemsCount(selector) {
    return selector.count;
}

/**
 * Given a selector that resolves to multiple items, return the index of the
 * last item (count - 1).
 * @param {Selector} selector
 * @returns {Promise<number>} last index
 */
export async function getLastGridItemIndex(selector) {
    const count = await selector.count;
    return count - 1;
}

