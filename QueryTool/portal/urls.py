from django.contrib import admin
from django.urls import path
from portal import views
from .views import *

urlpatterns = [
    path("", home, name='home'),
   
    path("Somefunction/" , home ,name="home"),
    path('run_query/', run_query, name = "run_query"),
    
    
]
