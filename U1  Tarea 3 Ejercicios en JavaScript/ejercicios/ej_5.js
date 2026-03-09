function likes(num) {
    if (num < 1000) return num.toString();
    if (num < 1000000) return Math.floor(num / 1000) + "K";
    return Math.floor(num / 1000000) + "M";
}

console.log(likes(983));
console.log(likes(1900));
console.log(likes(54000));
console.log(likes(25222444));