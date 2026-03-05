// This is a sample C file to test the semicolon insertion

#include <stdio.h>
#include <stdlib.h>

// Lines that should get semicolons:
int x = 5
int y = 10
char* message = "Hello, world!"

// Function declaration (should not get semicolon)
void printMessage(char* msg);

// Function definition
void printMessage(char* msg) {
    printf("%s\n", msg)
}

// Struct definition
struct Point {
    int x
    int y
} // No semicolon needed here

// Typedef struct
typedef struct {
    float x
    float y
    float z
} Vector3D // Semicolon needed here

// Main function
int main() {
    printf("x = %d, y = %d\n", x, y)
    
    // These should not get semicolons
    if (x > 0) {
        printf("x is positive\n")
    }
    
    for (int i = 0; i < 10; i++) {
        printf("%d ", i)
    }
    
    // This should get a semicolon
    Vector3D v = {1.0, 2.0, 3.0}
    
    // Preprocessor directive (should not get semicolon)
    #define MAX(a, b) ((a) > (b) ? (a) : (b))
    
    int max = MAX(x, y)
    
    return 0
}