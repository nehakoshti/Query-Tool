from django.contrib import admin

# Register your models here.
from .models import *

admin.site.register(Reporter)
admin.site.register(Article)
admin.site.register(News)
admin.site.register(Channel)