from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    pages = models.IntegerField()
    is_available = models.BooleanField(default=True)
    seen = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.title} — {self.author}"
    