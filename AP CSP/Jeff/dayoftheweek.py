m=int(input("the month:"))
d=int(input("the day:"))
y=int(input("the year:"))
def caculator (m,d,y):
    z = y - (14 - m) // 12
    x = z + z // 4 - z // 100 + z // 400
    c = m + 12 * ((14 - m) // 12)-2
    d1 = (d + x + 31 * c // 12) % 7
    return d1
print (caculator(m, d, y))
