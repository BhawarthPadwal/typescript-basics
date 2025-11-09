# TypeScript Reference Guide

## Basic Types and Variable Declarations (basics.ts)
- Variable declarations using `let`, `const`, and `var`
  - `let`: Block-scoped, can be reassigned but not redeclared
  - `const`: Block-scoped, cannot be reassigned or redeclared
  - `var`: Function-scoped, can be both reassigned and redeclared
- Basic types: string, number, boolean
- The `never` type for functions that never return
- Void return type for functions

## Classes and Access Modifiers (myClasses.ts)
- Class declaration with constructor
- Access modifiers: public, private
- Getters and setters
- Property initialization in constructor

## Interfaces and Implementation (myInterface2.ts)
- Interface declaration for object structure
- Multiple interface implementation
- Method declarations in interfaces
- Class implementing multiple interfaces

## Generics (myGenerics.ts)
- Generic functions with type parameters
- Generic constraints using `extends`
- Generic classes
- Array generics
- Type narrowing:
  - `instanceof` operator
  - `in` operator
  - Type predicates (`is`)
- Discriminated unions
- Exhaustiveness checking with `never`

## Abstract Classes (abstractClass.ts)
- Abstract class declaration
- Abstract methods
- Class inheritance
- Constructor in abstract classes
- Method implementation in derived classes

## Key Concepts Demonstrated

### Type System
- Static typing
- Type inference
- Union types
- Type assertions
- Interface declarations
- Type aliases

### Object-Oriented Features
- Classes
- Inheritance
- Abstract classes
- Interface implementation
- Access modifiers
- Getters/setters

### Advanced Types
- Generics
- Discriminated unions
- Type narrowing
- Type guards
- Never type
- Type predicates

### Best Practices
- Strong typing
- Interface segregation
- Abstract class usage
- Generic constraints
- Type safety

## Quick Reference Examples

### Generic Function
```typescript
function functionFour<T>(val: T): T {
    return val;
}
```

### Interface Implementation
```typescript
interface BodyPart {
    hasEars: boolean;
    hasEyes: boolean;
}

class Human implements BodyPart {
    constructor(
        public hasEars: boolean,
        public hasEyes: boolean
    ) {}
}
```

### Type Narrowing
```typescript
function isFish(pet: Fish | Bird): pet is Fish {
    return (pet as Fish).swim !== undefined;
}
```

### Class with Getters/Setters
```typescript
class User {
    private _courseCount = 1;
    
    get courseCount(): number {
        return this._courseCount;
    }
    
    set courseCount(value: number) {
        if (value <= 1) throw new Error("Course count should be more than 1");
        this._courseCount = value;
    }
}
```
