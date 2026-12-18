from .models import Bookmark, BookmarkFolder, Event
from rest_framework import serializers

class BookmarkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bookmark
        fields = ["url", "name"]

class BookmarkFolderSerializer(serializers.ModelSerializer):
    class Meta:
        model = BookmarkFolder
        fields = [ "color", "name", "description" ]


class EventSerializer(serializers.ModelSerializer):
    class Meta:
        model = Event
        fields = ["day_and_time", "name", "description"]