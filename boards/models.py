from django.db import models

# Create your models here.
class Board(models.Model):
    name = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Stack(models.Model):
    # This links the stack (e.g., TODO) to a specific Board
    board = models.ForeignKey(Board, related_name='stacks', on_delete=models.CASCADE)
    title = models.CharField(max_length=100)
    color = models.CharField(max_length=20, default='#B4E5A2')  # Hex color code
    # color = models.CharField(max_length=20, default='#CFD2F3')  # Hex color code

    def __str__(self):
        return f"{self.board.name} - {self.title}"

class Task(models.Model):
    stack = models.ForeignKey(Stack, related_name='tasks', on_delete=models.CASCADE)
    content = models.TextField(blank=True)
    title = models.CharField(max_length=200)
    color = models.CharField(max_length=20, default='#8ED973')  # Hex color code
    # color = models.CharField(max_length=20, default='#B5B9ED')  # Hex color code

    def __str__(self):
        # return self.content[:20]   
        return self.title
    
