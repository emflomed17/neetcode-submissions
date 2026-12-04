class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false

        console.log(s.split("").sort().toString())

        return s.split("").sort().toString() === t.split("").sort().toString()

        
    }
}
