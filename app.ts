type DiffType<T, U> = Exclude<keyof T, keyof U>;
type DiffKey<T, U> = Pick<T, DiffType<T, U>>;

function difference<T extends object, U extends object>(a: T, b: U): DiffKey<T, U> {
    for (const key1 of Object.keys(a) as (keyof T)[]) {
        if (key1 in b) {
            delete a[key1];
        } 
    }
    return a;
}


interface IA {
  a: number;
  b: string;
}

interface IB {
  a: number;
  c: boolean;
}

let a: IA = { a: 5, b: '' };
let b: IB = { a: 10, c: true };

interface IDifference {
  b: string;
}

let v0: IDifference = difference(a, b);
