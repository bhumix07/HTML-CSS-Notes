let c = document.getElementsByClassName("info")
console.log(c.length)           // 2
console.log(c)                  // HTMLCollection(2) [p.info, p.info]  (it gives all the collection of elements which have same class name)
console.log(c[0].textContent)   // JavaScript Batch    (to get the first element's content)
console.log(c[1].textContent)   // JavaScript    (to get the second element's content)