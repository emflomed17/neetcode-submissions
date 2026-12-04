class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const arraySet = new Set<number>()
        for (const item of nums) {
            if (arraySet.has(item)) return true;
            arraySet.add(item);
        }
        return false
    }
}
