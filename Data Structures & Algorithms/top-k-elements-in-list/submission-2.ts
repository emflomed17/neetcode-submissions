class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();
        const bucket: number[][] = [];
        const resultado: number[] = [];

        for (let i = 0; i < nums.length; i++) {
            map.set(nums[i], (map.get(nums[i]) ?? 0) + 1);
        }

        for (let i = 0; i <= nums.length; i++) {
            bucket[i] = [];
        }

        for (const [num, count] of map) {
            bucket[count].push(num);
        }

        for (let i = bucket.length - 1; i >= 0; i--) {
            for (const num of bucket[i]) {
                resultado.push(num);
                if (resultado.length === k) return resultado
            }
        }

        return [];
    }
}
