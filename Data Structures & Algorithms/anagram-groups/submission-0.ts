class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const map = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const sortedWord = strs[i].split("").sort().join("");
            if (map.has(sortedWord)!) {
                const value = map.get(sortedWord);
                map.set(sortedWord, [...value, strs[i]]);
            } else {
                map.set(sortedWord, [strs[i]]);
            }
        }
        return [...map.values()];
    }
}
