//iterative
function fib(n = 0) {
    const fibs = [0, 1];
    if (n <= 2) return fibs.slice(0, n);

    for (let i = 3; i <= n; i++) fibs.push(fibs.at(-1) + fibs.at(-2));

    return fibs;
}

//recursive
function fibsRec(n = 0) {
    const fibs = [0, 1];
    if (n <= 2) return fibs.slice(0, n);

    const prev = fibsRec(n - 1);
    prev.push(prev.at(-1) + prev.at(-2));

    return prev;
}
