let numbers = [1, 23, 44, 1, 61, 23, 1, 92, 23, 1, 9];

let k = Number(prompt('Nhập một số nguyên cần đếm'));

let count = 0;

for (let i = 0; i < numbers.length; i++){
    if(numbers[i] === k){
        count++;
    }
}

alert("Mảng hiện tại:" + numbers.join(", "));
alert("Số lần xuất hiện của " + k + "trong mảng là:" + count);