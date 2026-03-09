from rest_framework import serializers
from .models import Board, Stack, Task

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'stack', 'content', 'title', 'color']

class StackSerializer(serializers.ModelSerializer):
    tasks = TaskSerializer(many=True, read_only=True)

    class Meta:
        model = Stack
        fields = ['id', 'board', 'title', 'color', 'tasks']

class BoardSerializer(serializers.ModelSerializer):
    stacks = StackSerializer(many=True, read_only=True)

    class Meta:
        model = Board
        fields = ['id', 'name', 'created_at', 'stacks']