# JavaScript Interview Preparation — Day 01

## 1. var, let aur const mein kya difference hai?

**Interview-ready answer:** Teeno variable declarations hain. `var` function-scoped hota hai (top-level classic script mein global scope ho sakta hai); `let` aur `const` block-scoped hote hain.

| Feature | var | let | const |
| --- | --- | --- | --- |
| Scope | Function | Block | Block |
| Same scope mein redeclare | Yes (other var declaration) | No | No |
| Reassign | Yes | Yes | No |
| Before declaration access | undefined | ReferenceError (TDZ) | ReferenceError (TDZ) |
| Initial value required | No | No | Yes (ordinary declaration) |

### Cross-question: Hoisting aur Temporal Dead Zone (TDZ)

JavaScript scope setup mein declarations register karta hai, phir code execute karta hai. `var` ki binding pehle se **undefined** ke saath initialize hoti hai. `let` aur `const` ki binding bhi create hoti hai, lekin declaration execute hone tak uninitialized rehti hai. Is interval ko TDZ kehte hain; access karne par **ReferenceError** aata hai.

```js
console.log(a); // undefined
var a = 10;

// Separate example:
console.log(b); // ReferenceError
let b = 10;
```

### Cross-question: Scope

Function ke andar declare kiya gaya `var` function ke bahar accessible nahi hai. `if` jaise block ke andar declare kiya gaya `var` enclosing function mein block ke bahar bhi accessible hota hai. `let` aur `const` apne declaring block tak limited hote hain.

### Cross-question: Redeclaration vs reassignment

```js
let score = 5;
score = 10; // reassignment allowed
// let score = 20; // same-scope redeclaration: SyntaxError
```

### Cross-question: const object ki property change kar sakte hain?

Haan. `const` **binding** ko fixed rakhta hai, object ko immutable nahi banata.

```js
const user = { name: "Ansh" };
user.name = "Shivmani"; // allowed: same object
// user = { name: "New" }; // TypeError: reassignment
```

**Revision focus:** var function scope vs block scope; TDZ error is ReferenceError; const binding vs object mutation. Concept discussed and corrected. ✅ Practical complete: correctly predicted that var declared in an if block is accessible outside the block (5), while let is not (ReferenceError); learner reported running the example.
