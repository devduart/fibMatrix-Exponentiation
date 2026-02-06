# Fibonacci with Matrix Exponentiation

A purely functional TypeScript implementation to compute the **nth Fibonacci number** with **$O(\log n)$** time complexity.

This approach replaces linear iteration ($O(n)$) and naïve recursion ($O(2^n)$) with **Matrix Exponentiation**, enabling the near-instant computation of very large Fibonacci numbers (e.g., $F_{1000+}$) using `BigInt`.

## Mathematical Foundation

The algorithm is based on the algebraic property that the nth power of the **Q-Matrix** generates Fibonacci numbers:

$$
\begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}^n = \begin{pmatrix} F_{n+1} & F_n \\ F_n & F_{n-1} \end{pmatrix}
$$

By raising the base matrix to the power $n$, the value of $F_n$ is found at position `[0][1]` (first row, second column) of the resulting matrix.

| Symbol   | Type / Signature | Description                                                                  |
| :------- | :--------------- | :--------------------------------------------------------------------------- |
| `Mat2x2` | `Type`           | Nested `readonly` tuple representing an immutable 2×2 matrix.               |
| `mult`   | `(A, B) -> C`    | Pure matrix multiplication. Takes two matrices and returns a new one.        |
| `pow`    | `(M, n) -> R`    | Recursive exponentiation ($O(\log n)$). If $n$ is even, computes $(M^2)^{n/2}$. |
| `fib`    | `n -> bigint`    | Entry function. Raises the base matrix and extracts the $F_n$ element.       |
