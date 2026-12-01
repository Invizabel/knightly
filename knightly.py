import math

class Knightly:
    def one(self):
        return 1
    def e(self):
        return self.eml(self.one(),self.one())
    def eml(self,x,y):
        return math.exp(x) - math.log(y)
    def exp(self,x):
        return self.eml(x,self.one())
    def ln(self,x):
        return self.eml(self.one(),self.eml(self.eml(self.one(),x),self.one()))
    def sub(self,x,y):
        return self.eml(self.ln(x),self.exp(y))
    def zero(self):
        return self.ln(self.one())
    def pos(self,x):
        return self.eml(self.one(),self.eml(self.eml(self.one(),self.eml(x,self.one())),self.one()))
    def neg(self,x):
        return 1
    def add(self,x,y):
        pass


k = Knightly()

a=3.5
b=5

t1 = k.one()
print(t1)
t2 = k.e()
print(t2)
t3 = k.eml(a,b)
print(t3)
t4 = k.exp(a)
print(t4)
t5 = k.ln(a)
print(t5)
t6 = k.sub(a,b)
print(t6)
t7 = k.zero()
print(t7)
t8 = k.pos(a)
print(t8)
t9 = k.neg(a)
print(t9)
