export function* mergeSort(array) {
  const aux = array.slice();
  yield* mergeSortHelper(array, 0, array.length - 1, aux);
  yield { array: [...array], indices: [] };
}

function* mergeSortHelper(main, start, end, aux) {
  if (start >= end) return;
  const mid = Math.floor((start + end) / 2);
  yield* mergeSortHelper(aux, start, mid, main);
  yield* mergeSortHelper(aux, mid + 1, end, main);
  yield* merge(main, start, mid, end, aux);
}

function* merge(main, start, mid, end, aux) {
  let i = start;
  let j = mid + 1;
  let k = start;

  while (i <= mid && j <= end) {
    yield { array: [...main], indices: [i, j] };
    if (aux[i] <= aux[j]) {
      main[k++] = aux[i++];
    } else {
      main[k++] = aux[j++];
    }
    yield { array: [...main], indices: [k - 1] };
  }

  while (i <= mid) {
    main[k++] = aux[i++];
    yield { array: [...main], indices: [k - 1] };
  }

  while (j <= end) {
    main[k++] = aux[j++];
    yield { array: [...main], indices: [k - 1] };
  }
}
