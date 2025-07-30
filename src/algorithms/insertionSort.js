export function insertionSort(array) {
  function* generator() {
    for (let i = 1; i < array.length; i++) {
      let key = array[i];
      let j = i - 1;
      while (j >= 0 && array[j] > key) {
        array[j + 1] = array[j];
        yield { array: [...array], indices: [j, j + 1] };
        j--;
      }
      array[j + 1] = key;
      yield { array: [...array], indices: [j + 1] };
    }
    yield { array: [...array], indices: [] };
  }
  return generator();
}
