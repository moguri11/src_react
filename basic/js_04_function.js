function add(a, b) {
    return a + b;
}

console.log(add(1, 2));
console.log(add(1));

// 기본값 매개변수
function add(a, b = 0) {
    return a + b;
}

console.log(add(1, 2));
console.log(add(1));

function add3(...a) {
    // ...하면 배열로 받음
    let result = 0;

    result = a.reduce((total, x) => (total += x));
    return result;
}
console.log(add3(1, 2, 3));
console.log(add3(1, 2, 3, 4, 5, 6, 7));

// 전개구문 (separater, oparater) 복제할 때 많이 사용
let arr = [1, 2, 3, 4, 5];
console.log(...arr);

let str = 'hello';
console.log(...str);

//불변형 프로그래밍
const obj = { name: '홍길동', age: 20 }; // 불변형
const obj2 = { ...obj, age: 30, addr: '광주' }; // ...하면 const내에서 복제가 됨, 같은 키값은 수정이 됨
console.log(obj, obj2);

// 함수지향형
function add4(a, b, ...fn) {
    let c = 0;
    fn.forEach((f) => (c += f(a, b)));
    return c;
}

console.log(
    add4(
        10,
        20,
        (a, b) => a + b,
        (a, b) => a - b,
    ),
);
