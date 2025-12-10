// Question NO 1)
let a = 5;

// Q1
let exp1 = ((4 + 5) && "abc" || false + "test") * (a-- || --a) || (false && (++a + 1)) * "end";

// (4 + 5) = 9
// 9 && abc = abc
// "abc" || false + "test" = abc
// a-- || --a = 5
// abc * 5 = NaN
// false && (++a + 1) = false
// false * end = NaN
// Answer of exp1: NaN.

// Q2
let exp2 = 10 * ("foo" && 5 + (++a) || "bar") && (false + "test") || 0 && true;

// ("foo" && 5 + (++a) || "bar") = 11
// 10 * 11 = 110
// (false + "test") = falsetest
// falsetest || 0 && true = falsetest
// Answer of exp2: falsetest.

// Q3
let exp3 = 3 + (a-- || "start") * 4 && (--a + "value") * (1 + 2) + "result";

// (a-- || "start") = 5
// 5 * 4 = 20
// 20 + 3 = 23
// (--a + "value") = 4value
// (1 + 2) = 3
// 4value * 3 = NaN
// NaN + result = NaNresult
// Answer of exp3: NaNresult.

// Q4
let exp4 = "hello" * (++a + true) || (2 + 3 * "abc") * (0 + 1) + "xyz" && 0;

// (++a + true) = 6 + 1 = 7
// "hello" * 7 = NaN
// (2 + 3 * "abc") = NaN
// NaN * (0 + 1) = NaN
// NaN + "xyz" = NaNxyz
// NaNxyz && 0 = 0
// Answer of exp4: 0.

// Q5
let exp5 = (true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a- + 2;

// true = 1
// (0 + 1) * "test" = NaN
// 4 = 4
// false = false
// 3 + "value" = 3value
// "3value" * a- = NaN
//  NaN + 2 = NaN
// Answer of exp5: true.

// Q6
let exp6 = ++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--;

// ++a + "abc" = 6abc
// (4 * 2) + 3 = 11
// (0 + 1) = 1
// (3 * "hello") = NaN
// a-- = 5
// Answer of exp6: 11.

// Q7
let exp7 = ("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result";

// ("foo" + 5) = foo5
// (++a + true) = 7
// "foo5" * 7 = NaN
// (true + 2) = 3
// 2 * 3 + 3 = 9
// "result" = "result" 
// Answer of exp7: 9.

// Q8
let exp8 = (0 + 1) && (true + 0) || (false + "test") * 4 && 3 + 2 || "value";

// (0 + 1) && (true + 0) = 1
// (false + "test") = falsetest
// falsetest * 4 = NaN
// 3 + 2 = 5
// "value" = value
// Answer of exp8: 1.

// Q9
let exp9 = 3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null;

// (true + 1) = 2
// 3 * "abc" = NaN
// NaN + 2 = NaN
// (++a + "test") = 6test
// (3 + "result") = 3result
// null = null
// Answer of exp9: 3result.

// Q10
let exp10 = (++a + false) && "start" || 0 + 1 && "value" || 5 * "end" && a++;

// (++a + false) = 6
// "start" = start
// 0 + 1 = 1
// "value" = value
// 5 * "end" = NaN
// a++ = 5
// Answer of exp10: start.

// Q11
let exp11 = (false && "hello") + (a++ || 3 + "test") * 4 || 5 * "abc" && 0;

// (false && "hello") = false
// (a++ || 3 + "test") = 5
// 5 * 4 = 20
// 5 * "abc" = NaN
// Answer of exp11: 32.

// Q12
let exp12 = "hello" * (true + 0) + 2 || (false + 1) * 3 && "result" || 4 + "test";

// (true + 0) = 1
// "hello" * 1 = NaN
// NaN + 2 = NaN
// (false + 1) * 3 = 3
// "result" = result
// 4 + "test" = 4test
// Answer of exp12: result.

// Q13
let exp13 = 5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4;

// (a++ || false) = 5
// 5 * 5 = 25
// 25 + 2 = 27
// (false + "test") = falsetest
// 3 * "end" = NaN
// Answer of exp13: falsetest.

// Q14
let exp14 = (false + "abc") * 2 || (--a + 1) * "start" + 3 && 4 || "end";

// (false + "abc") * 2 = NaN
// (--a + 1) * "start" + 3 = NaN
// 4 = 4
// "end" = end
// Answer of exp14: end.

// Q15
let exp15 = (0 + "foo") * 3 + (true && "result") || "start" + (++a + 1) * 4;

// (0 + "foo") * 3 = NaN 
// (true && "result") = result
// NaN + result = NaNresult
// (++a + 1) * 4 = 28
// "start" + 28 = start28
// Answer of exp15: NaNresult.

// Q16
let exp16 = 2 * "end" || (false && true) || "start" + (--a + 2) * 5 && null;

// 2 * "end" = NaN
// (false && true) = false
// (--a + 2) * 5 = 30
// "start" + 30 = start30
// null = null
// Answer of exp16: null.

// Q17
let exp17 = 3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4;

// ("test" + a--) = test5
// 3 + 2 * test5 = NaN
// (false + 3) * 5 = 15
// 0 + "value" && 4 = 4
// Answer of exp17: 4.

// Q18
let exp18 = "start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0;

// (false || 2 * "end") = false
// "string" = string
// (++a + 1) * 3 = 21
// 21 + "result" = 21result
// Answer of exp18: 0.

// Q19
let exp19 = ((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7;

// (5 + 1) = 6
// ((5 + 1) && "foo") = foo
// (++a + 2) = 8
// (false + 3) = 3
// 8 * 3 = 24
// 24 + "test" = 24test
// 7 = 7
// Answer of exp19: foo.

// Q20
let exp20 = 2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0;

// 2 * 3 + "hello" = 6hello
// (false + ++a) = 6
// 6 * "result" = NaN
// "end" + 5 || 0 = end5
// Answer of exp20: end5.

// Q21
let exp21 = 5 * (true + ++a) && ("test" + false) || 7 * (true + 2) + "value";

// (true + ++a) = 7
// 5 * 7 = 35
// ("test" + false) = testfalse
// (true + 2) = 3
// 7 * 3 = 21
// 21 + "value" = 21value
// Answer of exp21: testfalse.

// Q22
let exp22 = "foo" + 4 && (++a + 1) * "start" || 5 + 6 * (false + true) && "test";

// "foo" + 4 = foo4
// (++a + 1) = 7
// 7 * "start" = NaN
// (false + true) = 1
// 5 + 6 * 1 = 11
// 11 && "test" = test
// Answer of exp22: test.

// Q23
let exp23 = (false && 2) || (a++ + 1) * "end" && "start" || 4 * 5 && "result";

// (false && 2) = false
// (a++ + 1) = 7
// 7 * "end" = NaN
// (a++ + 1) * "end" && "start" = false
// 4 * 5 = 20
// 4 * 5 && "result" = result
// Answer of exp23: result.

// Q24
let exp24 = 3 + 2 * "test" || (false + a--) * "hello" && "world" + 1 || 2;

// 3 + 2 * "test" = NaN
// (false + a--) * "hello" = NaN
// "world" + 1 = world1
// "world" + 1 || 2 = 2
// Answer of exp24: 2.

// Q25
let exp25 = (3 + 4) * (false || a--) && 5 || "start" + 1 + "test" && 0;

// (3 + 4) * (false || a--) = 35
// (3 + 4) * (false || a--) && 5 = 5
// "start" + 1 + "test" = start1test
// Answer of exp25: 5.

// Q26
let exp26 = "hello" && 3 * 2 + (a++ + 1) || (false + true) * "result" + "end";

// (a++ + 1) = 6
// 3 * 2 + (a++ + 1) = 12
// (false + true) * "result" = NaN
// NaN + "end" = NaNend
// Answer of exp26: 12.

// Q27
let exp27 = 3 * "test" + (true + 2) && (false || "value") || "start" + a++;

// (true + 2) = 3
// 3 * "test" = NaN
// NaN + 3 = NaN
// (false || "value") = value
// "start" + a++ = start5
// Answer of exp27: start5.

// Q28
let exp28 = (false + 1) * "hello" || 3 + (a-- && 5) * "result" || "world";

// (false + 1) = 1
// (false + 1) * "hello" = NaN
// 3 + (a-- && 5) * "result" = NaN
// 3 + (a-- && 5) * "result" || "world" = world
// Answer of exp28: world.

// Q29
let exp29 = "start" + 2 * (true || 1) && (false || "value") * 5 + "result";
console.log(exp29);

// (true || 1) = true
//  2 * true = 2 * 1 = 2
// "start" + 2 = start2
// (false || "value") = value
// (false || "value") * 5 = NaN
// NaN + "result" = NaNresult 
// Answer of exp29: NaNresult.

// Q30
let exp30 = (true + 3) * "test" || 1 * 5 && (false + "value") + "end" || a--;

// (true + 3) = 4
// (true + 3) * "test" = NaN
// 1 * 5 = 5
// (false + "value") + "end" = falsevalueend
// 1 * 5 && (false + "value") + "end" = falsevalueend
// a-- = 5
// Answer of exp30: falsevalueend.

// Q31
let exp31 = 3 + "end" || 2 * "test" && (++a + true) || "start" + 1;

// 3 + "end" = 3end
// 2 * "test" = NaN
// 3 + "end" || 2 * "test" = 3end
// (++a + true) = 7
// "start" + 1 = start1
// Answer of exp31: 3end.

// Q32
let exp32 = (0 + 3) * (true + false) || 5 * "hello" + 2 && (false + "test");

// (0 + 3) = 3
// (true + false) = 1 + 0 = 1
// (0 + 3) * (true + false) = 3
// 5 * "hello" + 2 = NaN
// (false + "test") = falsetest 
// Answer of exp32: 3.

// Q33
let exp33 = 2 + 3 && ("end" + a++) || (false + "test") * 4 && 5;

// 2 + 3 && ("end" + a++) = end5
// (false + "test") * 4 = NaN
//  (false + "test") * 4 && 5 = NaN
// Answer of exp33: end5.

// Q34
let exp34 = "hello" + 4 * (false + a--) || 3 && "start" + 1 || (true + "test");

// (false + a--) = 5
// "hello" + 4 * (false + a--) = hello20
// 3 && "start" + 1 = start1
// (true + "test") = truetest 
// Answer of exp34: hello20.

// Q35
let exp35 = "start" && (a-- || "test") * 4 + 5 && (false + "end") || 2;

// "start" = start
// (a-- || "test") * 4 + 5 = 25
// (false + "end") = falseend
// (false + "end") || 2 = falseend 
// Answer of exp35: falseend.

// Q36
let exp36 = 1 + "value" && (++a + 2) || (3 + "result") * true && 4;

// 1 + "value" = 1value
// (++a + 2) = 8
// (3 + "result") * true = NaN
// (3 + "result") * true && 4 = NaN
// Answer of exp36: 8.

// Q37
let exp37 = "hello" && 2 + "test" || (++a + 3) && (true + "value") + 1;

// "hello" && 2 + "test" = 2test
// (++a + 3) = 9
// (++a + 3) && (true + "value") + 1 = truevalue1 
// Answer of exp37: 2test.

// Q38
let exp38 = 5 * (a-- || "test") && 6 * "result" || 2 + "end";

// 5 * (a-- || "test") = 25
// 6 * "result" = NaN
// 2 + "end" = 2end
// Answer of exp38: 2end.

// Q39
let exp39 = "start" && (false + 1) * 2 || 3 + 4 * "hello" + 5 && 0;

// "start" && (false + 1) * 2 = 2
// 3 + 4 * "hello" + 5 = NaN
// 3 + 4 * "hello" + 5 && 0 = NaN 
// Answer of exp39: 2.

// Q40
let exp40 = (false || "test") * 5 || 6 + (a-- && "result") * 4;

// (false || "test") * 5 = NaN
// 6 + (a-- && "result") * 4 = NaN
// Answer of exp40: NaN.

// Q41
let exp41 = "start" && (3 + 2) * "test" + 5 || 4 * (false + 1) && "hello";

// "start" && (3 + 2) * "test" + 5 = NaN
// 4 * (false + 1) = 4
// 4 * (false + 1) && "hello" = hello
// Answer of exp41: hello.

// Q42
let exp42 = 1 + 2 * "end" || (false + 3) && "result" * 4 + a--;

// 1 + 2 * "end" = NaN
// (false + 3) = 3
// "result" * 4 + a-- = NaN
// Answer of exp42: NaN.

// Q43
let exp43 = (false && a--) || 4 * (3 + 2) && "start" + 5;

// (false && a--) = false
// 4 * (3 + 2) = 20
// "start" + 5 = start5
// 4 * (3 + 2) && "start" + 5 = start5
// Answer of exp43: start5.

// Q44
let exp44 = 3 + 2 * (true + 5) && "value" + 1 || (++a + 2) + "test";

// 3 + 2 * (true + 5) = 15
// "value" + 1 = value1
// (++a + 2) + "test" = 8test
// Answer of exp44: value1.

// Q45
let exp45 = (false || 1) + "test" && 5 + (3 * a--) || "end" + 2;

// (false || 1) + "test" = 1test
// 5 + (3 * a--) = 20
// "end" + 2 = end2
// Answer of exp45: 20.

// Q46
let exp46 = (2 * a-- + 4) && "test" || 3 + "hello" && (false + 1) * 5;

// (2 * a-- + 4) = 14
// "test" || 3 + "hello" = test
// (false + 1) * 5 = 5
// Answer of exp46: test.

// Q47
let exp47 = 0 + "result" && (3 + 1) * 2 || (false + a--) * "end";

// 0 + "result" = 0result
// (3 + 1) * 2 = 8
// (false + a--) * "end" = NaN
// Answer of exp47: 8.

// Q48
let exp48 = (false || 1) * "test" && 4 || (true + 2) * "hello" + a--;

// (false || 1) * "test" && 4 = NaN
// (true + 2) * "hello" + a-- = NaN
// Answer of exp48: NaN.

// Q49
let exp49 = (2 * 3) + "result" && 4 * (a-- + 1) || "start" + 2 + "end";

// (2 * 3) + "result" = 6result
// 4 * (a-- + 1) = 24
// "start" + 2 + "end" = start2end
// Answer of exp49: 24.

// Q50
let exp50 = 32 && true - ++a && " " || "true"; // for a = 5

// 32 && true - ++a = 1 - 6 = -5
// 32 && true - ++a && " " = " "
// " " || "true" = " "
// Answer of exp50: " ".

// Q51
let exp51 = (5 + 2) * (a-- + 1) || "start" + (++a + "end") * 3;

// (5 + 2) * (a-- + 1) = 42
// "start" + (++a + "end") * 3 = startNaN
// Answer of exp51: 42.

// Q52
let exp52 = (++a && 3) * "test" || 4 + "start" * (a-- + "result");

// (++a && 3) * "test" = NaN
// 4 + "start" * (a-- + "result") = NaN
// Answer of exp52: NaN.

// Q53
let exp53 = 3 + "value" * (++a + 1) || (a-- && "start") + "end";

// 3 + "value" * (++a + 1) = NaN
// (a-- && "start") + "end" = startend
// Answer of exp53: startend.

// Q54
let exp54 = (a-- + 2) * "result" || (false && 5) * "test" + 4;

// (a-- + 2) * "result" = NaN
// (false && 5) * "test" + 4 = NaN
// Answer of exp54: NaN.

// Q55
let exp55 = "start" + 5 * (a-- + "test") || (false + 2) * "value";

// "start" + 5 * (a-- + "test") = startNaN
// (false + 2) * "value" = NaN
// Answer of exp55: startNaN.

// Q56
let exp56 = 4 * (a-- + 1) + "test" || (++a + 3) * "start" + 5;

// 4 * (a-- + 1) + "test" = 24test
// (++a + 3) * "start" + 5 = NaN
// Answer of exp56: 24test.

// Q57
let exp57 = (3 * "test" + 1) || (++a && a--) * "result" || "value";

// (3 * "test" + 1) = NaN
// (++a && a--) * "result" = NaN
// (++a && a--) * "result" || "value" = value
// Answer of exp57: value.

// Q58
let exp58 = (a-- + "start") * "result" || (false + 2) + "end" + 3;

// (a-- + "start") * "result" = NaN
// (false + 2) + "end" + 3 = 2end3
// Answer of exp58: 2end3.

// Q59
let exp59 = 5 * (a-- + 3) * "test" || (false && "start") + 2;

// 5 * (a-- + 3) * "test" = NaN
// (false && "start") + 2 = 2
// Answer of exp59: 2.

// Q60
let exp60 = (a-- + "value") * "test" + 4 || (false + 2) * "end";

// (a-- + "value") * "test" + 4 = NaN
// (false + 2) * "end" = NaN
// Answer of exp60: NaN.

// Q61
let exp61 = 3 + (++a + "result") || (a-- + 2) * "test" + 5;

// 3 + (++a + "result") = 36result
// (a-- + 2) * "test" + 5 = NaN
// Answer of exp61: 36result.

// Q62
let exp62 = "start" + (a-- + "test") * 3 || (false && 4) * "end" + 5;

// "start" + (a-- + "test") * 3 = startNaN
// (false && 4) * "end" + 5 = false
// Answer of exp62: startNaN.

// Q63
let exp63 = (++a + 2) * "test" || "value" + (a-- + 3) * "result";

// (++a + 2) * "test" = NaN
// "value" + (a-- + 3) * "result" = valueNaN
// Answer of exp63: valueNaN.

// Q64
let exp64 = 5 * "end" + (a-- + 1) * "test" || "start" + (false && "result");

// 5 * "end" + (a-- + 1) * "test" = NaN
// "start" + (false && "result") = startfalse
// Answer of exp64: startfalse.

// Q65
let exp65 = "value" + 3 * (a-- + "test") || (false + 1) * "end";

// "value" + 3 * (a-- + "test") = valueNaN
// (false + 1) * "end" = NaN
// Answer of exp65: valueNaN.

// Q66
let exp66 = (++a + "test") * 2 || (a-- + 1) * "start" + "result";

// (++a + "test") * 2 = NaN
// (a-- + 1) * "start" + "result" = NaNresult
// Answer of exp66: NaNresult.

// Q67
let exp67 = "start" + (a-- + 3) * "end" || (++a + "test") * 5;

// "start" + (a-- + 3) * "end" = startNaN
// (++a + "test") * 5 = NaN
// Answer of exp67: startNaN.

// Q68
let exp68 = 2 * (a-- + 1) + "result" || (false && "start") * 3;

// 2 * (a-- + 1) + "result" = 12result
// (false && "start") * 3 = false
// Answer of exp68: 12result.

// Q69
let exp69 = 4 + (a-- + "test") * 5 || (false + 2) * "start";

// 4 + (a-- + "test") * 5 = NaN
// (false + 2) * "start" = NaN
// Answer of exp69: NaN.

// Q70
let exp70 = (a-- + 2) * "result" || (false && "end") + 3;

// (a-- + 2) * "result" = NaN
// (false && "end") + 3 = 3
// Answer of exp70: 3.

// Q71
let exp71 = "test" + 2 * (a-- + 3) || (false && "start") + 4;

// "test" + 2 * (a-- + 3) = test16
// (false && "start") + 4 = 4
// Answer of exp71: test16.

// Q72
let exp72 = 3 * (a-- + "value") || (false + 2) * "test";

// 3 * (a-- + "value") = NaN
// (false + 2) * "test" = NaN
// Answer of exp72: NaN.

// Q73
let exp73 = (a-- + "test") * 4 || (false + 1) * "result" + "start";

// (a-- + "test") * 4 = NaN
// (false + 1) * "result" + "start" = NaNstart
// Answer of exp73: NaNstart.

// Q74
let exp74 = (++a + 5) * "end" || (a-- + 2) * "result" + "start";

// (++a + 5) * "end" = NaN
// (a-- + 2) * "result" + "start" = NaNstart
// Answer of exp74: NaNstart.

// Q75
let exp75 = (3 * "test") + (a-- + "start") || (false + 1) * "result";

// (3 * "test") + (a-- + "start") = NaN5start
// (false + 1) * "result" = NaN
// Answer of exp75: NaN5start.