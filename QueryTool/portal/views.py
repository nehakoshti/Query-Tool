
from django.db.models.fields import DateField
from django.http.response import JsonResponse,HttpResponse
from django.shortcuts import redirect, render,HttpResponseRedirect
from .models import *
from django.db import connection

from django.apps import apps 
from django.contrib import admin 
from django.contrib.admin.sites import AlreadyRegistered 
from django.urls import reverse
from django.core import serializers

# ------- gives tables in database------
with connection.cursor() as cursor:
    cursor.execute('''SELECT table_name FROM information_schema.tables 
        WHERE 
            table_name NOT like 'auth%' 
            and table_name NOT like 'django%' 
            and table_schema not in ('information_schema','pg_catalog') 
            and table_type='BASE TABLE' ; ''')
    tables = cursor.fetchall()

def home(request):    
    data=[]       
    if request.method=='GET':
        # print(request.GET)
        # print(request.GET.get('table_expand[]'))
        # print([i for i in request.GET.items()])
        
         
        for i in request.GET.items():
            print(i[1])
            with connection.cursor() as cursor:
                # table info- column name and data type
                cursor.execute('''SELECT column_name, data_type FROM information_schema.columns  
                    WHERE table_name = '{s}' ORDER BY ORDINAL_POSITION;'''.format( s = i[1] ))
                tb = cursor.fetchall()
                print(tb)

                # primary key
                cursor.execute('''SELECT a.attname, format_type(a.atttypid, a.atttypmod) 
                    AS data_type FROM pg_index i 
                    JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = ANY(i.indkey) 
                    WHERE  i.indrelid = '{s}'::regclass AND i.indisprimary;'''.format( s = i[1] )) 
                primary_key = (cursor.fetchall())[0][0]
                print(primary_key)

                # foreign keys
                cursor.execute( '''SELECT     
                    tc.table_name, 
                    kcu.column_name, 
                    ccu.table_name AS foreign_table_name,
                    ccu.column_name AS foreign_column_name 
                FROM 
                    information_schema.table_constraints AS tc 
                    JOIN information_schema.key_column_usage AS kcu
                    ON tc.constraint_name = kcu.constraint_name
                    AND tc.table_schema = kcu.table_schema
                    JOIN information_schema.constraint_column_usage AS ccu
                    ON ccu.constraint_name = tc.constraint_name
                    AND ccu.table_schema = tc.table_schema
                WHERE tc.constraint_type = 'FOREIGN KEY' AND tc.table_name='{s}';'''.format( s = i[1] )) 
                foreign_keys = (cursor.fetchall())
                print("FOREIGN KEY------------",foreign_keys)
               
                return JsonResponse({"data":tb, 'primary_key':primary_key, 'foreign_keys':foreign_keys})   
         
    print("HOME\n",tables,"\n",data,"\n")  
    return render(request,'output.html',{"tables":tables, 'data':data})


def run_query(request):
    print("------------------------------query-------------------------")
    print(request.GET["query"])
    query = request.GET["query"]
    with connection.cursor() as cursor:
        cursor.execute(query)
        result = cursor.fetchall()
        print(result)
    return JsonResponse({"data":result}) 











    









    