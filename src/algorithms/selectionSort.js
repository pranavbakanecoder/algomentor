export function selectionSort(array) {
  function* generator() {
    for (let i = 0; i < array.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < array.length; j++) {
        yield { array: [...array], indices: [j, minIdx] };
        if (array[j] < array[minIdx]) {
          minIdx = j;
        }
      }
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      yield { array: [...array], indices: [i, minIdx] };
    }
    yield { array: [...array], indices: [] };
  }
  return generator();
}
