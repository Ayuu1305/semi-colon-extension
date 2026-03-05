// C Sample Code for testing semicolon insertion
// Lines that should get semicolons are missing them intentionally

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Macro definitions (should not get semicolons)
#define MAX_LENGTH 100
#define SQUARE(x) ((x) * (x))
#define PI 3.14159

// Global variables (should get semicolons)
int globalVar = 42
char globalString[MAX_LENGTH] = "Hello, World!"

// Function declarations (should not get semicolons)
void printMessage(const char* msg);
int add(int a, int b);
double calculateArea(double radius);

// Struct definition
struct Point {
    int x
    int y
} // No semicolon needed here

// Typedef struct
typedef struct {
    char name[MAX_LENGTH]
    int age
    float height
} Person // Semicolon needed here

// Enum definition
enum Color {
    RED,
    GREEN,
    BLUE
} // No semicolon needed here

// Function implementations
void printMessage(const char* msg) {
    printf("Message: %s\n", msg)
}

int add(int a, int b) {
    return a + b
}

double calculateArea(double radius) {
    return PI * SQUARE(radius)
}

// Function to create a Point
struct Point createPoint(int x, int y) {
    struct Point p
    p.x = x
    p.y = y
    return p
}

// Function to print a Point
void printPoint(struct Point p) {
    printf("Point(%d, %d)\n", p.x, p.y)
}

// Function to create a Person
Person createPerson(const char* name, int age, float height) {
    Person person
    strncpy(person.name, name, MAX_LENGTH - 1)
    person.name[MAX_LENGTH - 1] = '\0'
    person.age = age
    person.height = height
    return person
}

// Function to print a Person
void printPerson(Person person) {
    printf("Person: %s, Age: %d, Height: %.2f\n", person.name, person.age, person.height)
}

// Main function
int main() {
    // Local variables (should get semicolons)
    int x = 10
    int y = 20
    char message[MAX_LENGTH] = "Testing semicolon insertion"

    // Output (should get semicolons)
    printf("x = %d, y = %d\n", x, y)
    printf("Message: %s\n", message)

    // Function calls (should get semicolons)
    printMessage("Hello from function")
    int result = add(5, 7)
    printf("Result: %d\n", result)
    double area = calculateArea(2.5)
    printf("Area: %.2f\n", area)

    // If statement (should not get semicolon)
    if (x > 5) {
        printf("x is greater than 5\n")
    }

    // For loop (should not get semicolon)
    for (int i = 0; i < 5; i++) {
        printf("%d ", i)
    }
    printf("\n")

    // While loop (should not get semicolon)
    int counter = 0
    while (counter < 3) {
        printf("Counter: %d\n", counter)
        counter++
    }

    // Do-while loop (should get semicolon after the while part)
    counter = 0
    do {
        printf("Do-while counter: %d\n", counter)
        counter++
    } while (counter < 3)

    // Switch statement (should not get semicolon)
    int choice = 1
    switch (choice) {
        case 0:
            printf("Choice is 0\n")
            break
        case 1:
            printf("Choice is 1\n")
            break
        default:
            printf("Unknown choice\n")
    }

    // Using struct (should get semicolons)
    struct Point p1 = createPoint(3, 4)
    printPoint(p1)
    
    struct Point p2
    p2.x = 5
    p2.y = 6
    printPoint(p2)

    // Using typedef struct (should get semicolons)
    Person person1 = createPerson("John Doe", 30, 1.75)
    printPerson(person1)
    
    Person person2
    strncpy(person2.name, "Jane Smith", MAX_LENGTH - 1)
    person2.age = 25
    person2.height = 1.65
    printPerson(person2)

    // Dynamic memory allocation (should get semicolons)
    int* dynamicArray = (int*)malloc(5 * sizeof(int))
    for (int i = 0; i < 5; i++) {
        dynamicArray[i] = i * 10
    }
    
    for (int i = 0; i < 5; i++) {
        printf("%d ", dynamicArray[i])
    }
    printf("\n")
    
    free(dynamicArray)

    return 0
}