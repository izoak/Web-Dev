def count_words(sentence):
    probel = 1
    for i in sentence:
        if i == " ":
            probel += 1
    return probel

sentence = input("")
result = count_words(sentence)
print(result)