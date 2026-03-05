// This is a sample C++ file to test the semicolon insertion

#include <iostream>
#include <vector>
#include <string>

// Lines that should get semicolons:
int x = 5
int y = 10
std::string message = "Hello, world!"

// Class definition
class Point {
private:
    int x
    int y

public:
    Point(int x, int y) : x(x), y(y) {}
    
    void print() {
        std::cout << "Point(" << x << ", " << y << ")" << std::endl
    }
} // No semicolon needed here

// Namespace
namespace Math {
    const double PI = 3.14159
    
    double square(double x) {
        return x * x
    }
}

// Template function
template <typename T>
T add(T a, T b) {
    return a + b
}

// Main function
int main() {
    std::cout << "x = " << x << ", y = " << y << std::endl
    
    // These should not get semicolons
    if (x > 0) {
        std::cout << "x is positive" << std::endl
    }
    
    for (int i = 0; i < 10; i++) {
        std::cout << i << " "
    }
    std::cout << std::endl
    
    // This should get a semicolon
    Point p(3, 4)
    p.print()
    
    // Vector initialization
    std::vector<int> numbers = {1, 2, 3, 4, 5}
    
    // Range-based for loop
    for (const auto& num : numbers) {
        std::cout << num << " "
    }
    std::cout << std::endl
    
    // Using template function
    std::cout << "5 + 3 = " << add(5, 3) << std::endl
    
    return 0
}