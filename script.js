function decimalToBinary(num) {
  // your code here
	let s="";
	while (num) {
		let ans=num%2;
		s=String(ans)+s;
		num=Math.floor(num/2);
		
	}
	return s;
}
const num = parseInt(prompt("Enter a number."));
alert(decimalToBinary(num));
