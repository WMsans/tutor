import math

def area_rectangle (b,h):
    return b*h
def area_trapezoid (b1,b2,h1):
    return h1*(b1 + b2)/2
def area_triangle(a,b,c):
    s=(a+b+c)/2
    a=math.sqrt(s*(s-a)*(s-b)*(s-c))
    return a
def f_to_c (f):
    return 5/9*(f-32)
