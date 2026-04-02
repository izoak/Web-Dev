class Animal:
    def __init__(self, name, age, weight):
        self.name = name
        self.age = age
        self.weight = weight
        self.isHungry = True

    def speak(self):
        return "sound"
    def feed(self):
        if self.isHungry:
            self.isHungry = False
            return f"{self.name} is fed."
        return f"{self.name} is not hungry."
    
    def __str__(self):
        return f"{self.name} is {self.age} years old."

class Dog(Animal):
    def __init__(self, name, age, weight):
        super().__init__(name, age, weight)
    def speak(self):
        return "Woof!"
class Cat(Animal):
    def __init__(self, name, age, weight):
        super().__init__(name, age, weight)
    def speak(self):
        return "Meow!"