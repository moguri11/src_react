// 변수 (es6기준)
let a = 10; // 변수
const b = '가나다'; // 상수
var c = true; // 프로퍼티(window, global)

console.info(a, b, c);
console.log(console);

// var console = 'abcd';
// console.log(console);

console.log(10 + 20); // 상수풀
console.log('=============');

// 자바스크립트 데이터 타입
console.log(typeof 10); // number
console.log(typeof 10.1); // number 실수도 넘버임
console.log(typeof '10.1'); // string
console.log(typeof true); // boolean
console.log(typeof function () {}); // function 이게 있어서 함수지향적 프로그램(js)
console.log(typeof ((i) => i)); // function
console.log(typeof {}); // object new 키워드가 필요없음 바로 객체 생성가능
console.log(typeof []); // object 이친구는 배열
console.log(typeof aaaa); // undefined 초기화가 안된 변수명

console.log(1 + '2');
console.log('1' + 2);
console.log('1' / 2);
console.log('1' * 1 + 2);

// 템플릿 문자열
console.log(`1+2= ${1 + 2}`); // 파이썬 f스트링 느낌

// 비교 연산자
console.log(123 == '123'); // ture 값만따짐
console.log(123 === '123'); // false 타입, 값

// 형변환
console.log(Number('1') + 2);
console.log(Number(true) + 2); // 3 여기도 true =1 , false = 0 적용 다중선택할 때 유용
console.log(Number('abcd')); // NAN(not a number)
console.log(Number('123abcd')); // NAN(not a number)
console.log(isNaN(Number('123abcd'))); // true

//구조분해할당
let arr = [1, 2, 3];
let [d, e, f] = arr;
console.log(d, e, f);

let [g, h, i] = [1, 2];
console.log(g, h, i); // 이러면 i에 undefined 가 배정

/*
let [g = 0, h =0 , i=0 ] = [1, 2];
console.log(g, h, i); // 이렇기 초기값 선언 가능 
*/

let { p1, p2, p3 } = {
    p1: 1,
    p2: 'str',
    p3: true,
};
console.log(p1, p2, p3);
// ajax 할때 많이 씀 HashMap처럼 받아옴
