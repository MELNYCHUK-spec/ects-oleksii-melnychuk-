class ECTS {
    constructor(score) {
        this.score = score;
    }

    ectsFromScore() {
        if (typeof this.score === "string" && this.score.trim() === "") {
            throw new Error('Score cannot be empty');
        }
        if (typeof this.score !== "string" && typeof this.score !== "number") {
            throw new Error('Score must be a number or numeric string');
        }
        const score = Number(this.score)

        if (!Number.isFinite(score)) {
            throw new Error('Score must be number');
        }
        if (score < 0 || score > 100) {
            throw new Error('Score must be in 0 - 100 range');
        }
        if (score >= 90) return 'A';
        if (score >= 82) return 'B';
        if (score >= 74) return 'C';
        if (score >= 65) return 'D';
        if (score >= 60) return 'E';
        return 'F';
    }
}

module.exports = ECTS;