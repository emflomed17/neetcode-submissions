class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const mainMap = new Map<string, number>();


        for (let i = 0; i < s.length; i++) {
            mainMap.set(s[i], (mainMap.get(s[i]) ?? 0) + 1);
        }

        for (let i = 0; i < t.length; i++) {
            const newValue = (mainMap.get(t[i]) ?? 0) - 1;
            mainMap.set(t[i], newValue)
            if (mainMap.get(t[i]) < 0) return false
        }

        return true;
    }
}
