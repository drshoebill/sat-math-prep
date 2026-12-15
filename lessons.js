/* The 21 skills: lesson, worked example, traps and a 3-question practice set for each. */
window.DOMAINS={A:"Algebra",M:"Advanced Math",P:"Problem-Solving & Data Analysis",G:"Geometry & Trigonometry"};
window.SKILLS=[
/* ================= Algebra ================= */
{id:"lin1",d:"A",name:"Linear equations in one variable",
intro:"A linear equation has a variable raised only to the first power. Solving it means undoing what was done to the variable, one step at a time, while keeping both sides balanced.",
keys:["Distribute and clear fractions first: multiply every term by the least common denominator.","Collect variable terms on one side and constants on the other, then divide by the coefficient.","Read what is asked. If the question wants 2x + 1 or 3x − 1, you can often get it directly without finding x.","Check by substituting your answer back into the original equation."],
ex:{p:"Solve (x + 4)/3 − 2 = (x − 1)/2.",steps:["The denominators are 3 and 2, so multiply every term by 6: 2(x + 4) − 12 = 3(x − 1).","Distribute: 2x + 8 − 12 = 3x − 3, which simplifies to 2x − 4 = 3x − 3.","Subtract 2x from both sides and add 3: −1 = x.","Check: (−1 + 4)/3 − 2 = 1 − 2 = −1, and (−1 − 1)/2 = −1. Both sides match."],a:"x = −1"},
traps:["Multiplying only the first term by the denominator, or distributing to only the first term in parentheses.","Solving for x when the question asks for an expression such as 6x + 7."],
prac:[
{t:"spr",q:"If 7x − 4 = 2x + 21, what is the value of x?",a:5,e:"5x − 4 = 21, so 5x = 25 and x = 5."},
{t:"spr",q:"If 2(3x − 1) = 22, what is the value of 3x − 1?",a:11,e:"Divide both sides by 2: 3x − 1 = 11. No need to find x."},
{q:"What value of n satisfies n/4 + n/6 = 5?",c:["6","10","12","30"],a:2,e:"Multiply by 12: 3n + 2n = 60, so 5n = 60 and n = 12."}]},

{id:"linm",d:"A",name:"Linear functions and models",
intro:"A linear model describes a quantity that changes by the same amount for every one-unit change in another quantity. The SAT asks you to build these models and to explain what their numbers mean.",
keys:["In y = mx + b, m is the rate of change: how much y changes per one unit of x.","b is the starting value: the value of y when x = 0.","From two data points, rate = (change in y) ÷ (change in x). Then use one point to find b.","Say interpretations with units: \"$0.15 per minute\", \"18 gallons per minute\"."],
ex:{p:"A phone plan costs $26 for 40 minutes of calls and $35 for 100 minutes. Write a linear model for the cost C after m minutes, and interpret each number.",steps:["Rate: (35 − 26) ÷ (100 − 40) = 9 ÷ 60 = 0.15 dollars per minute.","Starting value: 26 = 0.15(40) + b = 6 + b, so b = 20.","Model: C = 0.15m + 20.","Interpretation: $20 is the base charge with no calls, and each minute adds $0.15."],a:"C = 0.15m + 20"},
traps:["Swapping the rate and the starting value.","Using a later data value as the starting value instead of the value at x = 0."],
prac:[
{q:"A candle is 30 centimeters tall and burns down 1.5 centimeters each hour. Which equation gives its height h, in centimeters, after t hours?",c:["h = 30 − 1.5t","h = 1.5 − 30t","h = 30 + 1.5t","h = 30t − 1.5"],a:0,e:"Start at 30 and subtract 1.5 for each hour: h = 30 − 1.5t."},
{t:"spr",q:"The function f is linear, f(2) = 11, and f(6) = 23. What is the value of f(0)?",a:5,e:"Slope = (23 − 11)/(6 − 2) = 3. Going back 2 units from x = 2: f(0) = 11 − 2(3) = 5."},
{q:"The number of concert tickets still available, T, d days after sales open is modeled by T = 5,000 − 320d. What is the best interpretation of 320 in this context?",c:["About 320 tickets are sold each day.","There are 320 tickets left when sales open.","Ticket sales last 320 days.","About 5,000 tickets are sold each day."],a:0,long:1,e:"320 is the rate: each day, the number of available tickets drops by 320."}]},

{id:"line",d:"A",name:"Lines in the xy-plane",
intro:"Every line in the xy-plane can be described by its slope and one point on it. Most line questions are about finding the slope and the y-intercept, or about the relationship between two lines.",
keys:["Slope = (y₂ − y₁) ÷ (x₂ − x₁): rise over run.","Slope-intercept form: y = mx + b. In standard form Ax + By = C, the slope is −A/B.","Parallel lines have equal slopes. Perpendicular slopes are negative reciprocals (2/3 and −3/2).","To find an intercept, set the other variable to 0."],
ex:{p:"Find the equation of the line through (2, −1) that is perpendicular to y = −(1/3)x + 5.",steps:["The given slope is −1/3, so the perpendicular slope is its negative reciprocal: 3.","Substitute the point into y = 3x + b: −1 = 3(2) + b.","Solve: b = −7.","The line is y = 3x − 7."],a:"y = 3x − 7"},
traps:["Using the reciprocal without changing the sign for a perpendicular slope.","Reading the x-coefficient in standard form as the slope."],
prac:[
{q:"What is the slope of the line with equation 3x + 4y = 12?",c:["−3/4","3/4","−4/3","3"],a:0,e:"4y = −3x + 12, so y = −(3/4)x + 3. The slope is −3/4."},
{t:"spr",q:"A line passes through (1, 4) and (3, 10). What is the y-coordinate of its y-intercept?",a:1,e:"Slope = (10 − 4)/(3 − 1) = 3. Then 4 = 3(1) + b, so b = 1."},
{t:"spr",q:"Line ℓ is parallel to y = 2x + 7 and passes through (3, 1). What is the x-coordinate of the x-intercept of line ℓ?",a:2.5,e:"Same slope, 2: 1 = 2(3) + b gives b = −5, so y = 2x − 5. Set y = 0: x = 5/2 = 2.5."}]},

{id:"sys",d:"A",name:"Systems of linear equations",
intro:"A system is two or more equations that share variables. Its solution is the point that makes every equation true at once, which is where the lines cross.",
keys:["Substitution works well when one variable is already alone (y = 3x − 1).","Elimination: scale one or both equations so a variable cancels when you add or subtract them.","In word problems, write one equation per fact: usually one for a count and one for a total value.","The question may ask for x + y, xy, or only one variable. Sometimes adding or subtracting the equations gives it directly."],
ex:{p:"Adult tickets cost $12 and student tickets cost $8. A theater sold 150 tickets for $1,520. How many adult tickets were sold?",steps:["Let a = adult tickets and s = student tickets: a + s = 150 and 12a + 8s = 1,520.","Multiply the first equation by 8: 8a + 8s = 1,200.","Subtract it from the second: 4a = 320, so a = 80.","Check: s = 70, and 12(80) + 8(70) = 960 + 560 = 1,520."],a:"80 adult tickets"},
traps:["Answering with the other variable (student tickets instead of adult tickets).","Sign errors when subtracting one equation from another."],
prac:[
{t:"spr",q:"x + 3y = 13 and 2x − 3y = −1. What is the value of x?",a:4,e:"Add the equations: 3x = 12, so x = 4."},
{t:"spr",q:"4x + 5y = 23 and 2x + 3y = 13. What is the value of x + y?",a:5,e:"Subtract the second equation from the first: 2x + 2y = 10, so x + y = 5."},
{q:"A farm has only chickens and cows. Together they have 40 heads and 110 legs. How many cows are on the farm?",c:["15","20","25","30"],a:0,e:"c + h = 40 and 4c + 2h = 110. Doubling the first gives 2c + 2h = 80; subtracting, 2c = 30, so c = 15."}]},

{id:"nsol",d:"A",name:"Number of solutions",
intro:"A linear equation or system can have one solution, no solution, or infinitely many. The SAT often asks for the constant that produces a given case.",
keys:["One-variable equation: if the x-terms cancel and a true statement is left (5 = 5), there are infinitely many solutions. A false statement (5 = 8) means no solution.","Two lines with different slopes cross once: exactly one solution.","Same slope, different y-intercepts: parallel lines, no solution.","Same slope and same intercept: the same line, infinitely many solutions. The equations are multiples of each other."],
ex:{p:"For what value of a does 3(2x − a) = 6x + 12 have infinitely many solutions?",steps:["Distribute: 6x − 3a = 6x + 12.","The 6x terms already match, so the equation is true for every x only if the constants match too: −3a = 12.","Solve: a = −4.","If a were anything else, the constants would differ and there would be no solution."],a:"a = −4"},
traps:["Matching one coefficient without scaling by the same factor.","Mixing up the conditions for \"no solution\" and \"infinitely many\"."],
prac:[
{q:"How many solutions does 4(x + 2) = 4x + 5 have?",c:["Zero","Exactly one","Exactly two","Infinitely many"],a:0,e:"4x + 8 = 4x + 5 leaves 8 = 5, which is false, so there is no solution."},
{t:"spr",q:"The system 2x + 6y = 9 and x + ky = 4 has no solution, where k is a constant. What is the value of k?",a:3,e:"For parallel lines the coefficients must be proportional: the x-coefficient halves (2 → 1), so 6 → 3. Then k = 3, and the constants 4.5 and 4 differ."},
{q:"Which system of equations has infinitely many solutions?",c:["y = 2x + 1 and y = 2x − 1","y = 2x + 1 and 4x − 2y = −2","y = 2x + 1 and y = −2x + 1","x + y = 3 and x − y = 3"],a:1,long:1,e:"4x − 2y = −2 becomes −2y = −4x − 2, or y = 2x + 1: the same line."}]},

{id:"ineq",d:"A",name:"Linear inequalities",
intro:"Inequalities work like equations, with one extra rule and some careful reading. In context, they describe limits: budgets, weights, minimums.",
keys:["Solve as you would an equation, but flip the inequality sign when you multiply or divide by a negative number.","\"At most\" and \"no more than\" mean ≤. \"At least\" and \"no less than\" mean ≥.","When the answer must be a whole number, round in the direction the limit allows: usually down for a maximum.","A point solves a system of inequalities only if it satisfies every inequality."],
ex:{p:"A student has $50 and wants to buy one $14 book and as many $3.50 notebooks as possible. What is the greatest number of notebooks she can buy?",steps:["Total cost: 14 + 3.5n ≤ 50.","Subtract 14: 3.5n ≤ 36.","Divide: n ≤ 10.28…","Notebooks are whole, so the greatest number is 10."],a:"10 notebooks"},
traps:["Forgetting to flip the sign after dividing by a negative.","Rounding up when the limit is a maximum."],
prac:[
{q:"Which describes all solutions to −3x + 7 > 19?",c:["x < −4","x > −4","x > 4","x < 4"],a:0,e:"−3x > 12. Dividing by −3 flips the sign: x < −4."},
{t:"spr",q:"A van can carry at most 1,500 pounds, including the driver. The driver weighs 190 pounds, and each crate weighs 60 pounds. What is the greatest number of crates the van can carry with the driver?",a:21,e:"190 + 60c ≤ 1,500, so 60c ≤ 1,310 and c ≤ 21.8…; round down to 21."},
{q:"Which point is a solution to y ≥ x + 2 and y ≤ 6 − x?",c:["(1, 4)","(3, 4)","(0, 1)","(2, 5)"],a:0,e:"(1, 4): 4 ≥ 3 ✓ and 4 ≤ 5 ✓. The others each fail one of the inequalities."}]},

/* ================= Advanced Math ================= */
{id:"expr",d:"M",name:"Equivalent expressions",
intro:"Two expressions are equivalent when they are equal for every value of the variable. The SAT tests the rules that let you rewrite one into the other.",
keys:["Subtracting a polynomial changes the sign of every term inside the parentheses.","Exponent rules: xᵃ · xᵇ = xᵃ⁺ᵇ; (xᵃ)ᵇ = xᵃᵇ; xᵃ ÷ xᵇ = xᵃ⁻ᵇ; x^(m/n) = ⁿ√(xᵐ).","Factoring patterns: a² − b² = (a − b)(a + b); a² + 2ab + b² = (a + b)².","If two polynomials are equal for all x, the coefficients of matching powers are equal."],
ex:{p:"If (3x − 2)² = ax² + bx + c for all x, what is a + b + c?",steps:["Expand: (3x − 2)² = 9x² − 12x + 4.","Match coefficients: a = 9, b = −12, c = 4.","Add: 9 − 12 + 4 = 1.","Shortcut: a + b + c is the value at x = 1, and (3 − 2)² = 1."],a:"1"},
traps:["Distributing a minus sign to only the first term.","Adding exponents when a power is raised to a power."],
prac:[
{q:"Which expression is equivalent to (2x³y)(5x²y⁴)?",c:["10x⁵y⁵","7x⁵y⁵","10x⁶y⁴","10x⁵y⁴"],a:0,e:"Multiply coefficients (2 · 5 = 10) and add exponents: x³⁺² = x⁵ and y¹⁺⁴ = y⁵."},
{q:"Which expression is equivalent to 9x² − 25?",c:["(3x − 5)(3x + 5)","(3x − 5)²","(9x − 5)(x + 5)","(3x + 5)²"],a:0,e:"Difference of squares: (3x)² − 5² = (3x − 5)(3x + 5)."},
{t:"spr",q:"For x > 0, (x⁶)^(1/3) ÷ x^(1/2) = xᵏ. What is the value of k?",a:1.5,e:"(x⁶)^(1/3) = x², and x² ÷ x^(1/2) = x^(2 − 1/2) = x^(3/2). So k = 3/2 = 1.5."}]},

{id:"quad",d:"M",name:"Solving quadratic equations",
intro:"A quadratic equation has an x² term. Get it equal to zero, then solve by factoring, by taking square roots, or with the quadratic formula.",
keys:["Set the equation equal to 0 before factoring.","Factoring ax² + bx + c: find two numbers that multiply to ac and add to b.","Square-root method: (x − h)² = k gives x = h ± √k.","Quadratic formula: x = (−b ± √(b² − 4ac)) / 2a. Sum of solutions = −b/a; product = c/a."],
ex:{p:"Solve 3x² − 5x − 2 = 0.",steps:["ac = 3 × (−2) = −6. Two numbers that multiply to −6 and add to −5 are −6 and 1.","Split the middle term: 3x² − 6x + x − 2.","Group: 3x(x − 2) + 1(x − 2) = (3x + 1)(x − 2).","Set each factor to 0: x = 2 or x = −1/3."],a:"x = 2 or x = −1/3"},
traps:["Sign errors: x − 5 = 0 gives x = 5, not −5.","Dividing only part of the numerator by 2a in the quadratic formula."],
prac:[
{q:"What are the solutions to x² + x − 12 = 0?",c:["3 and −4","−3 and 4","2 and −6","−2 and 6"],a:0,e:"(x + 4)(x − 3) = 0, so x = 3 or x = −4."},
{t:"spr",q:"What is the sum of the solutions to (x − 5)² = 49?",a:10,e:"x − 5 = ±7, so x = 12 or x = −2. The sum is 10."},
{t:"spr",q:"What is the sum of the solutions to 2x² − 9x + 4 = 0?",a:4.5,e:"Sum = −b/a = 9/2 = 4.5. (The solutions are 4 and 1/2.)"}]},

{id:"qgr",d:"M",name:"Quadratic graphs, the discriminant and nonlinear systems",
intro:"The graph of a quadratic is a parabola. Each form of the equation shows a different feature at a glance, and the discriminant tells you how many times the graph meets the x-axis or a line.",
keys:["Vertex form y = a(x − h)² + k: vertex (h, k). a > 0 opens up (minimum); a < 0 opens down (maximum).","Factored form y = a(x − p)(x − q): zeros at p and q, with the vertex halfway between them.","Standard form y = ax² + bx + c: axis x = −b/(2a), y-intercept c.","Discriminant b² − 4ac: positive means 2 real solutions, zero means 1, negative means none. To intersect a line and a parabola, set them equal and use it."],
ex:{p:"How many points do y = x² + 2x + 5 and y = 4x + 4 have in common?",steps:["Set the right sides equal: x² + 2x + 5 = 4x + 4.","Move everything to one side: x² − 2x + 1 = 0.","Discriminant: (−2)² − 4(1)(1) = 0, so there is exactly one solution.","It is x = 1, and y = 4(1) + 4 = 8: the line touches the parabola at (1, 8)."],a:"Exactly one point, (1, 8)"},
traps:["Reading the sign in vertex form backwards: (x + 3)² means h = −3.","Assuming every quadratic has two solutions."],
prac:[
{q:"What is the vertex of the graph of y = 2(x + 3)² − 7?",c:["(−3, −7)","(3, −7)","(−3, 7)","(2, −7)"],a:0,e:"x + 3 = x − (−3), so h = −3 and k = −7."},
{t:"spr",q:"What is the x-coordinate of the vertex of the graph of y = x² − 10x + 21?",a:5,e:"x = −b/(2a) = 10/2 = 5. (The zeros 3 and 7 are also centered at 5.)"},
{q:"For which value of c does x² + 4x + c = 0 have no real solutions?",c:["0","3","4","5"],a:3,e:"No real solutions needs 16 − 4c < 0, so c > 4. Only 5 works."}]},

{id:"expo",d:"M",name:"Exponential functions and models",
intro:"Exponential models describe quantities that change by the same percent, or the same factor, in each period: savings with interest, populations, depreciation, half-life.",
keys:["f(t) = a · bᵗ: a is the starting amount and b is the factor per period.","Growth by r percent: b = 1 + r. Decay by r percent: b = 1 − r. Write r as a decimal.","Doubling every d units: a · 2^(t/d). Half-life d: a · (1/2)^(t/d).","Linear change adds the same amount each period; exponential change multiplies by the same factor."],
ex:{p:"$2,000 is invested at 5% interest compounded once a year. Write a model and find the value after 3 years.",steps:["Starting amount a = 2,000; growth factor b = 1 + 0.05 = 1.05.","Model: V(t) = 2,000(1.05)ᵗ.","After 3 years: 2,000 × 1.05³ = 2,000 × 1.157625.","V(3) = $2,315.25."],a:"$2,315.25"},
traps:["Using the rate (0.05) instead of the factor (1.05).","Putting the period in the wrong place: doubling every 3 hours is 2^(t/3), not 2^(3t)."],
prac:[
{q:"Which function models a quantity that starts at 300 and decreases by 12% per year?",c:["f(t) = 300(0.88)ᵗ","f(t) = 300(0.12)ᵗ","f(t) = 300(1.12)ᵗ","f(t) = 300 − 0.12t"],a:0,e:"Decay by 12% leaves 88% each year: factor 1 − 0.12 = 0.88."},
{t:"spr",q:"A substance has a half-life of 4 days. If there are 80 grams now, how many grams will remain after 12 days?",a:10,e:"12 days is 3 half-lives: 80 → 40 → 20 → 10."},
{q:"Which situation is best modeled by an exponential function?",c:["A quantity increases by 5 units each year.","A quantity increases by 5% each year.","A quantity decreases by 5 units each year.","A quantity stays the same each year."],a:1,long:1,e:"A constant percent change multiplies by the same factor each year, which is exponential. Constant unit changes are linear."}]},

{id:"func",d:"M",name:"Function notation and transformations",
intro:"Function notation names an input-output rule. f(3) is an output; f(x) = 3 is an equation to solve. Transformations shift, stretch or flip a graph by changing the rule.",
keys:["f(a): substitute a for every x. Put negative inputs in parentheses.","f(x) = k: set the rule equal to k and solve for x.","Composition f(g(x)): find g(x) first, then use it as the input to f.","f(x) + k moves the graph up k; f(x − h) moves it right h; f(x + h) moves it left h; −f(x) flips it over the x-axis."],
ex:{p:"If f(x) = x² − 3x and g(x) = 2x + 1, what is f(g(2))?",steps:["Inside first: g(2) = 2(2) + 1 = 5.","Use 5 as the input to f: f(5) = 5² − 3(5).","Compute: 25 − 15 = 10."],a:"10"},
traps:["Moving the graph the wrong way horizontally: x − 3 moves right.","Evaluating the outer function first in a composition."],
prac:[
{t:"spr",q:"If f(x) = 3x² − 2x + 4, what is the value of f(−1)?",a:9,e:"3(−1)² − 2(−1) + 4 = 3 + 2 + 4 = 9."},
{q:"The function g is defined by g(x) = f(x + 2) − 5. How does the graph of g compare to the graph of f?",c:["Shifted left 2 and down 5","Shifted right 2 and down 5","Shifted left 2 and up 5","Shifted right 5 and down 2"],a:0,e:"x + 2 inside moves the graph left 2; −5 outside moves it down 5."},
{t:"spr",q:"If f(x) = 2x + 3 and g(x) = x² − 1, what is the value of g(f(1))?",a:24,e:"f(1) = 5, then g(5) = 25 − 1 = 24."}]},

{id:"rat",d:"M",name:"Rational and radical equations",
intro:"Rational expressions have variables in a denominator; radical equations have variables under a root. Both are solved with familiar algebra plus one extra step: checking for answers that don't really work.",
keys:["Simplify a rational expression by factoring top and bottom, then canceling common factors (never terms).","A denominator can never be 0, so those x-values are excluded.","Solve a rational equation by multiplying every term by the common denominator.","Solve a radical equation by isolating the root and squaring both sides, then check every answer in the original: squaring can create extraneous solutions."],
ex:{p:"Solve x/(x − 2) = 4/(x − 2) + 3.",steps:["Multiply every term by (x − 2): x = 4 + 3(x − 2).","Distribute: x = 4 + 3x − 6, so x = 3x − 2.","Solve: −2x = −2, so x = 1.","Check: x = 1 doesn't make a denominator 0, and 1/(−1) = −1 while 4/(−1) + 3 = −1. ✓"],a:"x = 1"},
traps:["Canceling terms, such as the x² in (x² − 9)/(x² + 5x + 6).","Keeping an extraneous solution from squaring."],
prac:[
{t:"spr",q:"What is the solution to √(x + 6) = 5?",a:19,e:"Square both sides: x + 6 = 25, so x = 19. Check: √25 = 5 ✓."},
{q:"What are all solutions to √(x + 7) = x + 1?",c:["2 only","−3 only","−3 and 2","No solution"],a:0,e:"Square: x + 7 = x² + 2x + 1, so x² + x − 6 = 0 and x = 2 or −3. Check −3: √4 = 2 but −3 + 1 = −2, so −3 is extraneous."},
{q:"For x ≠ 0, 4 and −4, which expression is equivalent to (x² + 4x)/(x² − 16)?",c:["x/(x − 4)","x/(x + 4)","(x + 4)/(x − 4)","−x/4"],a:0,e:"x(x + 4) / ((x − 4)(x + 4)) = x/(x − 4)."}]},

/* ================= Problem-Solving & Data Analysis ================= */
{id:"rate",d:"P",name:"Ratios, rates, proportions and units",
intro:"Ratios compare quantities; rates compare quantities with different units. Most of these questions come down to setting up a proportion or converting units carefully.",
keys:["Keep units matched in a proportion: flour/sugar = flour/sugar.","Find the unit rate (per 1) first, then scale up.","Convert units by multiplying by fractions equal to 1, such as (60 min / 1 h), so unwanted units cancel.","A ratio a : b splits a total into a + b equal parts."],
ex:{p:"A printer prints 45 pages in 3 minutes. How many hours will it take to print 8,100 pages?",steps:["Unit rate: 45 ÷ 3 = 15 pages per minute.","Time: 8,100 ÷ 15 = 540 minutes.","Convert: 540 min × (1 h / 60 min) = 9 hours."],a:"9 hours"},
traps:["Setting up a proportion upside down.","Converting to minutes when the question asks for hours."],
prac:[
{t:"spr",q:"On a map, 1 inch represents 25 miles. Two towns are 3.4 inches apart on the map. How many miles apart are they?",a:85,e:"3.4 × 25 = 85 miles."},
{t:"spr",q:"A runner covers 400 meters in 80 seconds. At this rate, how many kilometers will she run in 30 minutes?",a:9,e:"400 ÷ 80 = 5 m/s. 30 minutes = 1,800 s, and 5 × 1,800 = 9,000 m = 9 km."},
{q:"The ratio of boys to girls in a club is 3 : 5. The club has 40 members. How many are girls?",c:["15","24","25","30"],a:2,e:"3 + 5 = 8 parts, so each part is 5 members. Girls: 5 × 5 = 25."}]},

{id:"pct",d:"P",name:"Percentages",
intro:"Percent means \"per hundred.\" Most percent questions are fastest when you turn each percent into a multiplier.",
keys:["part = percent × whole (as a decimal).","Percent change = (new − old) ÷ old. Always divide by the original.","An increase of r is × (1 + r); a decrease of r is × (1 − r). Successive changes multiply; they don't add.","To find an original value: original = new ÷ multiplier."],
ex:{p:"After a 15% discount, a jacket costs $68. What was the original price?",steps:["A 15% discount leaves 85% of the price: original × 0.85 = 68.","Divide: original = 68 ÷ 0.85.","Original = $80. Check: 15% of 80 is 12, and 80 − 12 = 68."],a:"$80"},
traps:["Dividing by the new value when computing percent change.","Assuming +20% then −20% returns to the start (it gives 96%)."],
prac:[
{t:"spr",q:"What is 35% of 240?",a:84,e:"0.35 × 240 = 84."},
{t:"spr",q:"The price of an item rises from $50 to $62. By what percent did the price increase?",a:24,e:"(62 − 50) ÷ 50 = 12 ÷ 50 = 0.24 = 24%."},
{t:"spr",q:"After a 20% increase, a stock is worth $84 per share. What was the value per share, in dollars, before the increase?",a:70,e:"original × 1.20 = 84, so original = 84 ÷ 1.2 = 70."}]},

{id:"data",d:"P",name:"Data: center, spread and scatterplots",
intro:"These questions ask you to summarize data (its center and spread) and to read relationships from scatterplots and lines of best fit.",
keys:["Mean = sum ÷ count. Median = middle value of the ordered list. Range = max − min.","Outliers pull the mean much more than the median.","Standard deviation measures how spread out values are from the mean: more spread, larger SD.","On a line of best fit, predictions come from the line. The slope is the predicted change in y per one unit of x."],
ex:{p:"Five test scores are 72, 85, 85, 90 and 98. A sixth score of 40 is added. How do the mean and median change?",steps:["Before: sum 430, mean 86; ordered middle value, median 85.","After: sum 470, mean 470 ÷ 6 ≈ 78.3.","New ordered list 40, 72, 85, 85, 90, 98: median = (85 + 85) ÷ 2 = 85.","The mean drops by about 7.7; the median doesn't change."],a:"Mean decreases; median stays 85"},
traps:["Reading an actual data point instead of the line for a prediction.","Assuming a new value changes the median as much as it changes the mean."],
prac:[
{t:"spr",q:"The mean of 4 numbers is 15. When a fifth number is added, the mean of the 5 numbers is 17. What is the fifth number?",a:25,e:"Sum of 4 = 60; sum of 5 = 85. The fifth number is 85 − 60 = 25."},
{q:"A line of best fit for x, hours of TV watched per day, and y, test score, is y = −2.5x + 80. What is the best interpretation of −2.5?",c:["For each additional hour of TV per day, the predicted test score decreases by 2.5 points.","Students who watch no TV are predicted to score 2.5 points.","Each student watches 2.5 hours of TV per day.","The predicted test score decreases by 80 points for each hour of TV."],a:0,long:1,e:"The slope is the predicted change in y for each one-unit increase in x."},
{q:"Which data set has the largest standard deviation?",c:["5, 5, 5, 5","4, 5, 5, 6","1, 5, 5, 9","3, 5, 5, 7"],a:2,e:"All four have mean 5; 1, 5, 5, 9 has values farthest from 5."}]},

{id:"prob",d:"P",name:"Probability and two-way tables",
intro:"Probability is favorable outcomes divided by possible outcomes. Two-way tables organize counts by two categories, and the key skill is choosing the right denominator.",
keys:["P(event) = favorable ÷ total.","Conditional probability (\"given that\", \"if a ___ is selected\"): the denominator is only that group.","P(not A) = 1 − P(A).","Read row and column totals before computing anything."],
ex:{p:"Of 60 students, 35 are juniors and 25 are seniors. Of the juniors, 15 are in the band. If a junior is chosen at random, what is the probability the student is in the band?",steps:["The condition is \"a junior is chosen\", so the denominator is the 35 juniors, not all 60 students.","Favorable: juniors in the band = 15.","P = 15/35 = 3/7."],a:"3/7"},
traps:["Using the grand total as the denominator for a conditional question.","Conditioning on the wrong category (rows vs. columns)."],
prac:[
{q:"A bag contains 4 red, 6 blue and 10 green marbles. If one marble is drawn at random, what is the probability that it is not green?",c:["1/5","3/10","1/2","2/3"],a:2,e:"Not green: 4 + 6 = 10 out of 20, which is 1/2."},
{q:"In a survey of 100 people, 30 adults prefer cats, 20 adults prefer dogs, 15 teens prefer cats and 35 teens prefer dogs. If a person who prefers dogs is selected at random, what is the probability the person is a teen?",c:["7/20","7/11","7/10","11/20"],a:1,e:"Dog lovers: 20 + 35 = 55; teens among them: 35. P = 35/55 = 7/11."},
{t:"spr",q:"A fair number cube with faces 1 through 6 is rolled once. What is the probability of rolling a number greater than 4?",a:0.3333,e:"5 or 6: 2 outcomes out of 6, which is 1/3 (enter 1/3 or .3333)."}]},

{id:"infer",d:"P",name:"Sampling, inference and margin of error",
intro:"These questions ask what a study can and can't conclude. They are about reasoning, not computation.",
keys:["Results from a random sample can be generalized only to the population the sample was drawn from.","Estimate ± margin of error gives a range of plausible values for the population.","A larger random sample usually gives a smaller margin of error.","Only a randomized experiment (random assignment to groups) supports a cause-and-effect conclusion."],
ex:{p:"A random sample of 500 students at a university finds that 62% use the library weekly, with a margin of error of 3%. What can be concluded?",steps:["Plausible range for all students at this university: 62% ± 3%, so 59% to 65%.","The sample was drawn only from this university, so the conclusion doesn't extend to other schools.","It isn't certain that the true value is in the range, and it isn't exactly 62%."],a:"Between 59% and 65% of this university's students plausibly use the library weekly."},
traps:["Generalizing to a larger or different population.","Claiming cause and effect from an observational study."],
prac:[
{q:"To estimate how often adults in a city exercise, a researcher surveys 200 randomly chosen people at a gym. Why is the conclusion unreliable?",c:["The sample is not representative of all adults in the city.","200 people is too large a sample.","Surveys can never be used to make estimates.","The sample was chosen at random."],a:0,long:1,e:"People at a gym exercise more than typical adults, so the sample is biased."},
{q:"Which change would most likely decrease the margin of error of a survey?",c:["Increasing the size of the random sample","Asking fewer questions","Surveying only volunteers","Decreasing the size of the random sample"],a:0,long:1,e:"Larger random samples give more precise estimates."},
{q:"100 volunteers were randomly assigned to use a sleep app or no app. The app group slept significantly more. What is the most appropriate conclusion?",c:["The app likely causes more sleep for people similar to the volunteers.","The app causes more sleep for all adults.","The app has no effect on sleep.","Sleeping more causes people to use the app."],a:0,long:1,e:"Random assignment supports cause and effect, but only for people like those who volunteered."}]},

/* ================= Geometry & Trigonometry ================= */
{id:"area",d:"G",name:"Area and volume",
intro:"Most area and volume formulas are on the SAT reference sheet. The skill is choosing the right one and working backward from a given area or volume.",
keys:["Rectangle ℓw; triangle ½bh; circle πr²; box ℓwh; cylinder πr²h; cone and pyramid are ⅓ of the matching prism or cylinder.","Work backward: substitute what you know, then solve for the missing length.","If every length is multiplied by k, area is multiplied by k² and volume by k³.","A cube has 6 equal square faces."],
ex:{p:"A cone and a cylinder each have radius 3 and height 10. How much greater is the cylinder's volume?",steps:["Cylinder: π(3²)(10) = 90π.","Cone: ⅓ π(3²)(10) = 30π.","Difference: 90π − 30π = 60π."],a:"60π"},
traps:["Forgetting the ⅓ for cones and pyramids.","Scaling area or volume by k instead of k² or k³."],
prac:[
{t:"spr",q:"A rectangle has a perimeter of 34 and a length of 12. What is its area?",a:60,e:"2(12) + 2w = 34, so w = 5 and the area is 12 × 5 = 60."},
{q:"If the radius of a sphere is doubled, its volume is multiplied by what number?",c:["2","4","6","8"],a:3,e:"Volume depends on r³: 2³ = 8."},
{t:"spr",q:"A cylinder has a volume of 72π cubic inches and a height of 8 inches. What is its radius, in inches?",a:3,e:"πr²(8) = 72π, so r² = 9 and r = 3."}]},

{id:"ang",d:"G",name:"Lines, angles and triangles",
intro:"These questions use a small set of angle facts and the idea of similarity: same shape, proportional sides.",
keys:["Vertical angles are equal; angles on a line add to 180°.","Parallel lines cut by a transversal: corresponding and alternate interior angles are equal; same-side interior angles add to 180°.","Triangle angles add to 180°; an exterior angle equals the sum of the two remote interior angles.","Similar triangles: corresponding sides are proportional with scale factor k; areas scale by k²."],
ex:{p:"In triangle ABC, angle A = 2x°, angle B = (3x + 10)°, and the exterior angle at C is 110°. Find x.",steps:["The exterior angle at C equals the sum of the remote interior angles A and B.","2x + (3x + 10) = 110, so 5x + 10 = 110.","5x = 100, so x = 20 (A = 40°, B = 70°)."],a:"x = 20"},
traps:["Treating equal angles as supplementary, or the reverse.","Adding a difference instead of multiplying by the scale factor."],
prac:[
{t:"spr",q:"Two angles of a triangle measure 40° and 75°. What is the measure, in degrees, of the third angle?",a:65,e:"180 − 40 − 75 = 65."},
{q:"Two parallel lines are cut by a transversal. Corresponding angles measure (3x + 15)° and (5x − 25)°. What is x?",c:["10","20","23.75","40"],a:1,e:"Corresponding angles are equal: 3x + 15 = 5x − 25, so 40 = 2x and x = 20."},
{t:"spr",q:"Triangle ABC is similar to triangle DEF with AB = 8 and DE = 12. The area of ABC is 32. What is the area of DEF?",a:72,e:"Scale factor 12/8 = 1.5, so the area scales by 1.5² = 2.25: 32 × 2.25 = 72."}]},

{id:"trig",d:"G",name:"Right triangles and trigonometry",
intro:"Right triangles tie together the Pythagorean theorem, the special triangles and the three trig ratios.",
keys:["Pythagorean theorem: a² + b² = c², with c the hypotenuse. Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.","30°-60°-90°: x, x√3, 2x. 45°-45°-90°: s, s, s√2.","SOH-CAH-TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.","Complementary angles: sin θ = cos(90° − θ)."],
ex:{p:"In right triangle ABC, the right angle is at C, cos A = 0.8, and AB = 15. Find BC.",steps:["cos A = adjacent/hypotenuse = AC/AB, so AC = 0.8 × 15 = 12.","Pythagorean theorem: BC² = 15² − 12² = 225 − 144 = 81.","BC = 9 (a 3-4-5 triangle scaled by 3)."],a:"BC = 9"},
traps:["Using the angle's adjacent side when the opposite side is needed.","Mixing up the 30°-60°-90° and 45°-45°-90° ratios."],
prac:[
{t:"spr",q:"A right triangle has legs of length 7 and 24. What is the length of the hypotenuse?",a:25,e:"√(49 + 576) = √625 = 25."},
{q:"Which of the following is equal to sin 40°?",c:["cos 50°","cos 40°","sin 50°","tan 50°"],a:0,e:"sin θ = cos(90° − θ), and 90 − 40 = 50."},
{q:"An isosceles right triangle has a hypotenuse of length 10. What is the length of each leg?",c:["5","5√2","10√2","5√3"],a:1,e:"Hypotenuse = s√2, so s = 10/√2 = 5√2."}]},

{id:"circ",d:"G",name:"Circles",
intro:"Circle questions combine area and circumference with arcs, central angles, radians and the equation of a circle in the xy-plane.",
keys:["A = πr²; C = 2πr.","Arc length = (angle ÷ 360°) × 2πr, or r × θ with θ in radians. Sector area = (angle ÷ 360°) × πr².","π radians = 180°.","(x − h)² + (y − k)² = r² has center (h, k) and radius r. Complete the square to get this form."],
ex:{p:"Find the center and radius of x² + y² − 10x + 4y + 13 = 0.",steps:["Group: (x² − 10x) + (y² + 4y) = −13.","Complete the squares: add 25 and 4 to both sides: (x − 5)² + (y + 2)² = −13 + 25 + 4.","Simplify: (x − 5)² + (y + 2)² = 16.","Center (5, −2), radius √16 = 4."],a:"Center (5, −2), radius 4"},
traps:["Giving r² instead of r.","Reading the center's signs backwards: (x + 1)² means h = −1."],
prac:[
{q:"What are the center and radius of the circle (x + 1)² + (y − 4)² = 49?",c:["Center (−1, 4), radius 7","Center (1, −4), radius 7","Center (−1, 4), radius 49","Center (1, −4), radius 49"],a:0,e:"h = −1, k = 4, and r = √49 = 7."},
{t:"spr",q:"A circle has radius 6. The length of an arc with central angle 60° is kπ. What is the value of k?",a:2,e:"(60/360) × 2π(6) = (1/6)(12π) = 2π, so k = 2."},
{t:"spr",q:"What is 3π/4 radians in degrees?",a:135,e:"(3π/4) × (180°/π) = 135°."}]}
];
