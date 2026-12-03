from cube import *
names=[f+s for f in "URFDLB" for s in ["","2","'"]]
print("static const char *MN[18]={"+",".join('"%s"'%n for n in names)+"};")
print("static const unsigned char MP[18][54]={")
for n in names:
    f,k=parse(n)[0]; print("{"+",".join(map(str,move_perm(f,k)))+"},")
print("};")
