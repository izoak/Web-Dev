from models import Dog, Cat

def main():
    dog1 = Dog("Rex", 5, 25)
    cat1 = Cat("Whiskers", 3, 4)

    rescue_center = [dog1, cat1]
    print("--- Animal Rescue Center Inventory ---")
    for animal in rescue_center:
        print(animal)
        print(f"  Sound: {animal.speak()}")
        print(f"  Feeding: {animal.feed()}")