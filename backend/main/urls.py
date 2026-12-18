from django.urls import path, include
from . import views

from rest_framework import routers


router = routers.DefaultRouter()
router.register(r"bookmarks", views.BookmarkListSet)
router.register(r"folders", views.BookmarkFolders)
router.register(r"events", views.EventListSet)

urlpatterns = [
    path('', include(router.urls)),

]