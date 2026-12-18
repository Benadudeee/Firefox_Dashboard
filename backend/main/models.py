from django.db import models

# Models for my dashboard application (Still have to plan stuff too)
class BookmarkFolder(models.Model):
    # These will be mapped as hexes for now
    COLOR_CHOICES = {
        "Red" : "red",
        "Blue" : "blue",
        "Green" : "green",
        "Purple" : "purple",
        "Black" : "black",
    }

    color = models.CharField(choices=COLOR_CHOICES, max_length=10)
    name = models.CharField(max_length=200)
    description = models.TextField(max_length=500)



class Bookmark(models.Model):
    url = models.CharField(max_length=200)
    name = models.CharField(max_length=500)
    folder = models.ForeignKey(BookmarkFolder, on_delete=models.SET_NULL, null=True, related_name="bookmarks")


class Event(models.Model):
    day_and_time = models.DateTimeField()
    name = models.CharField(max_length=200)
    description = models.TextField(max_length=500)



class TodoList(models.Model):
    title = models.CharField(max_length=200)
    description = models.CharField(max_length=200)


class Todo(models.Model):
    title = models.CharField()
    todolist = models.ForeignKey(TodoList, on_delete=models.CASCADE)
