class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let count = Array(26).fill(0);
        let left = 0;
        let best = 0;
        const A = "A".charCodeAt();
        for (let right = 0; right < s.length; right++) {
            count[s.charCodeAt(right) - A]++;
            while (right - left + 1 - Math.max(...count) > k) {
                count[s.charCodeAt(left) - A]--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best
    }
}
