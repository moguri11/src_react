// 배열
let ary = [100, 200, 300, 400, 500];

for (let i = 0; i < ary.length; i++) {
    console.log(ary[i]);
}

for (let i in ary) {
    // 여기서 in은 index
    console.log(ary[i]);
}

let obj = {
    a: 100,
    b: 200,
    c: 300,
};

for (let item of ary) {
    console.log(item);
}

ary.forEach(function (item) {
    console.log(item);
});

ary.forEach((item) => console.log(item)); // 무명함수 만드는 법 화살표함수
ary.map((x) => x * 2).forEach((item) => console.log(item));
// map, filter, reduce,some, every
let total = ary.filter((x) => x >= 300).reduce((tot, x) => (tot += x));
console.log(total);

let result = ary.some((X) => X >= 500); //x 값이 ㅎ하ㄹ나라도 만족,
console.log(result);

//while 문 직접확인
