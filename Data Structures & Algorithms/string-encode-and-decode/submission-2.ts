class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        const encodedArray: string[] = [];

        for (const item of strs) {
            const encodedString = `${item.length}#${item}`;
            encodedArray.push(encodedString);
        }

        return encodedArray.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        //str = '5#Hello5#World' - Caso 1
        //str = '0#' - Caso 2

        const decodedArray: string[] = [];

        let n = 0;
        while (n < str.length) {
            const symbolIndex = str.indexOf("#", n); // 1 // 1
            const wordLength = Number(str.substring(n, symbolIndex)); // 5  //0
            const word = str.slice(symbolIndex + 1,  symbolIndex + 1 + wordLength) // 2,7   // 2, 2 
            decodedArray.push(word);
            n = symbolIndex + 1 + wordLength;
        }


        return decodedArray;
    }
}
