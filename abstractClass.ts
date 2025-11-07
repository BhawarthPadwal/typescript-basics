abstract class TakePhoto {
    constructor(
        public cameraMode: string,
        public filter: string
    ) {
        console.log('Inside abstract consturctor');
        
    }

    abstract getSepia(): void
}

// const b = new TakePhoto("test1", "test2")

class Instagram extends TakePhoto {
    constructor(
        public cameraMode: string,
        public filter: string
    ) {
        super(cameraMode, filter)
        console.log('Inside Instagram Constructor');
        
    }

    getSepia(): void {
        
    }
}

class YouTube extends Instagram {
    
}