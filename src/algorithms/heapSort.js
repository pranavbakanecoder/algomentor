export function* heapSort(arr) {
  const array = [...arr];
  const n = array.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(array, n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]];
    yield { array: [...array], indices: [0, i] };
    yield* heapify(array, i, 0);
  }

  yield { array: [...array], indices: [] };
}

function* heapify(array, n, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  if (left < n && array[left] > array[largest]) largest = left;
  if (right < n && array[right] > array[largest]) largest = right;

  if (largest !== i) {
    [array[i], array[largest]] = [array[largest], array[i]];
    yield { array: [...array], indices: [i, largest] };
    yield* heapify(array, n, largest);
  }
}
