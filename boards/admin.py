from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Board, Stack, Task

admin.site.register(Board)
admin.site.register(Stack)
admin.site.register(Task)