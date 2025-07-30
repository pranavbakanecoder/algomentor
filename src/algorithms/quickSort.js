export function* quickSort(arr) {
  const array = [...arr];
  const animations = [];
  yield* quickSortHelper(array, 0, array.length - 1, animations);
  yield { array: array.slice(), indices: [] };
}

function* quickSortHelper(array, low, high, animations) {
  if (low < high) {
    const pivotIndex = yield* partition(array, low, high, animations);
    yield* quickSortHelper(array, low, pivotIndex - 1, animations);
    yield* quickSortHelper(array, pivotIndex + 1, high, animations);
  }
}

function* partition(array, low, high, animations) {
  const pivot = array[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    yield { array: [...array], indices: [j, high] };
    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
      yield { array: [...array], indices: [i, j] };
    }
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  yield { array: [...array], indices: [i + 1, high] };
  return i + 1;
}
