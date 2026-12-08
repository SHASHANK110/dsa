class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let need = Array(26).fill(0);
        let window = Array(26).fill(0);

        const a = "a".charCodeAt();
        for (let i = 0; i < s1.length; i++) {
            need[s1.charCodeAt(i) - a]++;
            window[s2.charCodeAt(i) - a]++;
        }
        if (this.equalArr(need, window)) {
            return true;
        }
        for (let i = s1.length; i < s2.length; i++) {
            // forward increment 
            window[s2.charCodeAt(i) - a] ++
            // increment left one
            window[s2.charCodeAt(i-s1.length)-a]--

            // now check if they are equal

            if(this.equalArr(need,window)) return true
        }
        return false
    }

    equalArr(a1, a2) {
        for (let i = 0; i < 26; i++) {
            if (a1[i] !== a2[i]) return false;
        }
        return true;
    }
}
