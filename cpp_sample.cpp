// C++ Sample Code for testing semicolon insertion
// Lines that should get semicolons are missing them intentionally

#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <memory>

// Global variables (should get semicolons)
int globalVar = 42
std::string globalString = "Hello, World!"

// Namespace declaration
namespace TestNamespace {
    // Constants (should get semicolons)
    const double PI = 3.14159
    const int MAX_VALUE = 100

    // Function declaration (should not get semicolon)
    void printMessage(const std::string& msg);

    // Function definition
    void printMessage(const std::string& msg) {
        std::cout << "Message: " << msg << std::endl
    }

    // Class definition
    class TestClass {
    private:
        int x
        int y
        std::string name

    public:
        // Constructor (should not get semicolon after brace)
        TestClass(int x, int y, const std::string& name) : 
            x(x), 
            y(y),
            name(name) {
            std::cout << "TestClass created" << std::endl
        }

        // Methods
        void print() const {
            std::cout << "TestClass(" << x << ", " << y << ", " << name << ")" << std::endl
        }

        int getX() const { return x }
        int getY() const { return y }
        std::string getName() const { return name }

        // Method declaration (should not get semicolon)
        void setValues(int newX, int newY);

        // Method with implementation
        void setValues(int newX, int newY) {
            x = newX
            y = newY
            std::cout << "Values updated" << std::endl
        }
    } // No semicolon needed after class definition

    // Struct definition
    struct Point {
        double x
        double y
        
        void print() {
            std::cout << "Point(" << x << ", " << y << ")" << std::endl
        }
    } // No semicolon needed after struct definition

    // Template function
    template <typename T>
    T add(T a, T b) {
        return a + b
    }

    // Template class
    template <typename T>
    class Container {
    private:
        std::vector<T> data

    public:
        void add(const T& item) {
            data.push_back(item)
        }

        void print() const {
            for (const auto& item : data) {
                std::cout << item << " "
            }
            std::cout << std::endl
        }
    }
}

// Enum (should get semicolon)
enum Color {
    RED,
    GREEN,
    BLUE
}

// Enum class (should get semicolon)
enum class Direction {
    NORTH,
    SOUTH,
    EAST,
    WEST
}

// Main function
int main() {
    // Local variables (should get semicolons)
    int x = 10
    int y = 20
    std::string message = "Testing semicolon insertion"

    // Output (should get semicolons)
    std::cout << "x = " << x << ", y = " << y << std::endl
    std::cout << "Message: " << message << std::endl

    // If statement (should not get semicolon)
    if (x > 5) {
        std::cout << "x is greater than 5" << std::endl
    }

    // For loop (should not get semicolon)
    for (int i = 0; i < 5; i++) {
        std::cout << i << " "
    }
    std::cout << std::endl

    // While loop (should not get semicolon)
    int counter = 0
    while (counter < 3) {
        std::cout << "Counter: " << counter << std::endl
        counter++
    }

    // Using namespace elements (should get semicolons)
    TestNamespace::printMessage("Hello from namespace")
    auto result = TestNamespace::add(3.14, 2.71)
    std::cout << "Result: " << result << std::endl

    // Creating objects (should get semicolons)
    TestNamespace::TestClass obj(1, 2, "Test")
    obj.print()
    obj.setValues(3, 4)
    obj.print()

    // Using enum (should get semicolons)
    Color color = RED
    Direction dir = Direction::NORTH

    // Smart pointers (should get semicolons)
    auto ptr = std::make_shared<TestNamespace::TestClass>(5, 6, "Smart")
    ptr->print()

    // Vector operations (should get semicolons)
    std::vector<int> numbers = {1, 2, 3, 4, 5}
    numbers.push_back(6)
    
    // Range-based for loop (should not get semicolon)
    for (const auto& num : numbers) {
        std::cout << num << " "
    }
    std::cout << std::endl

    // Lambda function (should get semicolon)
    auto lambda = [](int a, int b) { return a * b }
    std::cout << "Lambda result: " << lambda(5, 6) << std::endl

    // Container template usage (should get semicolons)
    TestNamespace::Container<int> container
    container.add(10)
    container.add(20)
    container.add(30)
    container.print()

    return 0
}