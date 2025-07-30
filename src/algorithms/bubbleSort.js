export function* bubbleSort(arr) {
  const array = [...arr];
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...array], indices: [j, j + 1] };

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        yield { array: [...array], indices: [j, j + 1] };
      }
    }
  }

  yield { array: [...array], indices: [] };
}
