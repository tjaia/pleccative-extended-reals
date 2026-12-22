/*
    Pleccative Extended Real Number Library
    v1.0 by Jake Hagler
*/

class PER {
    static sign = {
        plec: 2,
        pos: 0,
        neg: 1
    }

    static add(n1, n2) {
        if (n1.sign == n2.sign) {
            return new PER(["+", "-", "|"][n1.sign] + (n1.absv + n2.absv));
        } else if (n1.absv == n2.absv) {
            return new PER("+0");
        } else if (n1.absv > n2.absv) {
            return new PER(["+", "-", "|"][n1.sign] + (n1.absv - n2.absv));
        } else {
            return new PER(["+", "-", "|"][n2.sign] + (n2.absv - n1.absv));
        }
    }

    static mult(n1, n2) {
        return new PER(["+", "-", "|"][(n1.sign + n2.sign) % 3] + Math.abs(n1.absv * n2.absv));
    }

    static realToPER(R) {
        if (R > 0) {
            return new PER(PER.sign.pos, R);
        } else if (R < 0) {
            return new PER(PER.sign.neg, R);
        } else {
            return new PER(PER.sign.pos, 0);
        }
    }

    constructor(str) {
        if (str == "0") {
            this.sign = "0";
            this.absv = 0
        }
        else {
            this.sign = { "+": 0, "-": 1, "|": 2 }[str[0]];
            this.absv = str.slice(1);
        }
    }

    toString() {
        switch (this.sign) {
            case 0:
                return ("+" + this.absv);
            case 2:
                return ("|" + this.absv);
            case 1:
                return ("-" + this.absv);
        }
    }

    valueOf() {
        if (this.sign == PER.sign.plec) {
            return undefined;
        } else {
            return (this.sign == 0 ? 1 : -1) * this.absv;
        }
    }

    addInv() {
        return [new PER(["+", "-", "|"][(this.sign + 1) % 3] + this.absv), new PER(["+", "-", "|"][(this.sign + 2) % 3] + this.absv)];
    }

    multInv() {
        if (this.sign == PER.sign.pos) return new PER("+" + 1 / this.absv);
        else if (this.sign == PER.sign.neg) return new PER("|" + (1 / this.absv));
        else return new PER("-" + (1 / this.absv));
    }
}