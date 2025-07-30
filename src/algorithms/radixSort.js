export function radixSort(array) {
  function* generator() {
    const getMax = (arr) => Math.max(...arr);
    const getDigit = (num, place) => Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
    const digitCount = (num) => (num === 0 ? 1 : Math.floor(Math.log10(Math.abs(num))) + 1);

    const maxDigits = digitCount(getMax(array));

    for (let k = 0; k < maxDigits; k++) {
      const buckets = Array.from({ length: 10 }, () => []);

      for (let i = 0; i < array.length; i++) {
        const digit = getDigit(array[i], k);
        buckets[digit].push(array[i]);
        yield { array: [...array], indices: [i] }; // Highlight the element being placed into a bucket
      }

      array = [].concat(...buckets);

      yield { array: [...array], indices: [] }; // After each pass
    }

    yield { array: [...array], indices: [] };
  }

  return generator();
}
