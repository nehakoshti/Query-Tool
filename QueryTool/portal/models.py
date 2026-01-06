from django.db import models

# Create your models here.


class Channel(models.Model):
    name = models.CharField(max_length=100)


class Reporter(models.Model):
    first_name = models.CharField(max_length=30)
    last_name = models.CharField(max_length=30)
    email = models.EmailField()

class Article(models.Model):
    headline = models.CharField(max_length=100)
    pub_date = models.DateField()
    reporter = models.ForeignKey(Reporter, on_delete=models.CASCADE)
    channel  = models.ForeignKey(Channel, on_delete=models.CASCADE)

class News(models.Model):
    name = models.CharField(max_length=100)
    tag = models.CharField(max_length=100, primary_key=True)
    channel  = models.ForeignKey(Channel,null=True, on_delete=models.SET_NULL)
