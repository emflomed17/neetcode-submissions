class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const arraySet = new Set(nums)
        return arraySet.size !== nums.length
    }
}
