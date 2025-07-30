export function introSort(array) {
  function* quickSort(start = 0, end = array.length - 1) {
    if (start >= end) return;

    let pivot = array[end];
    let i = start;
    for (let j = start; j < end; j++) {
      yield { array: [...array], indices: [j, end] };
      if (array[j] < pivot) {
        [array[i], array[j]] = [array[j], array[i]];
        yield { array: [...array], indices: [i, j] };
        i++;
      }
    }
    [array[i], array[end]] = [array[end], array[i]];
    yield { array: [...array], indices: [i, end] };

    yield* quickSort(start, i - 1);
    yield* quickSort(i + 1, end);
  }

  function* generator() {
    yield* quickSort();
    yield { array: [...array], indices: [] };
  }

  return generator();
}
