Objective: Create a simple program that sorts an array of years in ascending order.

## Steps
1. Create an array named `yearsArray` containing numerical years.
```javascript
const yearsArray = [1990, 1985, 2001, 1978, 2010];
```
2. Use the `sort` method to sort the `yearsArray` in ascending order. Pass a custom compare function to the `sort` method to sort the numerical values correctly.
```javascript
yearsArray.sort((a, b) => a - b);
```
3. Use `console.log` to output the sorted array.
```javascript
console.log('Sorted years ascending:', yearsArray);
```
4. Now run the code and view the sorted array of years in the console.
Output:
```
Sorted years ascending: [1978, 1985, 1990, 2001, 2010]
```

<details>
<summary>Full Code</summary>

```javascript
const yearsArray = [1990, 1985, 2001, 1978, 2010];
yearsArray.sort((a, b) => a - b);
console.log('Sorted years ascending:', yearsArray);
```
</details>

5. **Challenge**: Sort them in descending order (highest to lowest)
Output:
```
Sorted years ascending: [1978, 1985, 1990, 2001, 2010]
Sorted years descending: [2010, 2001, 1990, 1985, 1978]
```
<details>
<summary>Full Code</summary>

```javascript
const yearsArray = [1990, 1985, 2001, 1978, 2010];
yearsArray.sort((a, b) => a - b);
console.log('Sorted years ascending:', yearsArray);
yearsArray.sort((a, b) => b - a);
console.log('Sorted years descending:', yearsArray);
```
</details>
