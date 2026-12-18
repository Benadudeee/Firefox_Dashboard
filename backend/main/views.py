from django.shortcuts import render
from django.http import HttpResponse

from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .serializers import BookmarkSerializer, BookmarkFolderSerializer, EventSerializer
from .models import Bookmark, BookmarkFolder, Event

# Create your views here.
def home(req):
    return HttpResponse("Hello Wolrd")

class BookmarkFolders(viewsets.ModelViewSet):
    queryset = BookmarkFolder.objects.all()
    serializer_class = BookmarkFolderSerializer


class BookmarkListSet(viewsets.ModelViewSet):
    queryset = Bookmark.objects.all()
    serializer_class = BookmarkSerializer

    @action(detail=False, methods=['get'], url_path="get-frigged")
    def get_frigged(self, request):
        return Response({"res": "get frigged"})

class EventListSet(viewsets.ModelViewSet):
    queryset = Event.objects.all()
    serializer_class = EventSerializer