class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let left = 0;
        let longestStrLength = 0;

        let uniqueChars = new Set();
        for (let right = 0; right < s.length; right++) {
            while (uniqueChars.has(s[right])) {
                uniqueChars.delete(s[left]);
                left++;
            }
            uniqueChars.add(s[right]);
            longestStrLength = Math.max(longestStrLength, right - left + 1);
        }
        return longestStrLength;
    }
}
