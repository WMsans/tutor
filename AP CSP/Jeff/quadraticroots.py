a=int(input("enter a value"))
b=int(input("enter a value"))
c=int(input("enter a value"))
def function(a,b,c):
    if b**2-4*a*c<0:
        return 0
    elif b**2-4*a*c==0:
        return 1
    else:
        return 2

print(function(1, 2, 3))
