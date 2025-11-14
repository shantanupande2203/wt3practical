const greet1 = (name: string, id: number = 1): string => {
    return 'hello, ${name} your id is ${id}
};

const emp = greet1("karan");
console.log(emp);

const emp1 = greet1("karan", 5);
console.log(emp1);
