function mergeSort(nums) {
    if (nums.length <= 1) return nums;

    const middle = Math.floor(nums.length / 2);

    const left = mergeSort(nums.slice(0, middle));
    const right = mergeSort(nums.slice(middle));

    let l = 0;
    let r = 0;

    let merged = [];

    while (l < left.length && r < right.length)
        merged.push(left[l] <= right[r] ? left[l++] : right[r++]);

    merged = merged.concat(l == left.length ? right.slice(r) : left.slice(l));

    return merged;
}
