interface BodyPart {
    hasEars: boolean,
    hasEyes: boolean,
    hasNose: boolean
}

interface BodyFunc {
    canEar(): void
    canWalk(): string
}

class Human implements BodyPart, BodyFunc{
    constructor(
        public hasEars: boolean,
        public hasEyes: boolean,
        public hasNose: boolean
    ) {}

    canEar(): void {
        
    }

    canWalk(): string {
        return ``
    }
}