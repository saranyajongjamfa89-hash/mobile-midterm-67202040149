def screen(n, wire):
    bg,ink,pri,soft,warn = ("#fff","#000","#555","#eee","#ddd") if wire else ("#fff1f2","#1c1917","#9f1239","#ffe4e6","#fef3c7")
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" width="390" height="844" font-family="Noto Sans Thai,sans-serif"><rect width="390" height="844" fill="{bg}"/>']
    def box(x,y,w,h,f="#fff"): o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{0 if wire else 14}" fill="{f}" stroke="{"#000" if wire else "#e7e5e4"}"/>')
    def text(x,y,s,size=16,c=None,a="start",b=400): o.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{c or ink}" text-anchor="{a}" font-weight="{b}">{s}</text>')
    def button(y,s): box(16,y,358,56,pri); text(195,y+34,s,18,"#fff","middle",600)
    def rows(y):
        box(16,y,358,270)
        for i,(k,v) in enumerate([("เค้กเนยสด × 1","350"),("คุกกี้เนย × 2","360"),("ยอดรวม","710"),("ส่วนลด 10%","-71"),("ค่าจัดส่ง","50"),("ยอดสุทธิ","689"),("มัดจำ 50%","345"),("คงเหลือ","344")]):
            text(32,y+32+i*31,k,b=700 if i==5 else 400); text(358,y+32+i*31,v+" บาท",a="end")
    text(16,48,"STVC New Year Treats",24,pri,b=700)
    text(16,74,["เลือกขนมและวิธีรับสินค้า","ตรวจสอบยอดชำระ","รับคำสั่งจองแล้ว"][n-1],14)
    if n==1:
        for i,(k,p,q) in enumerate([("เค้กเนยสด",350,1),("คุกกี้เนย",180,2),("บราวนี่",150,0)]):
            y=100+i*88; box(16,y,358,76); text(32,y+33,k,b=600); text(32,y+57,f"{p} บาท",14)
            for x,w,s,f in [(212,44,"−",soft),(264,48,str(q),"#fff"),(320,44,"+",soft)]:
                box(x,y+16,w,44,f); text(x+w/2,y+44,s,20,a="middle")
        text(16,390,"วิธีรับสินค้า",b=600)
        box(16,404,173,56); text(102,438,"รับที่จุดจำหน่าย",a="middle")
        box(201,404,173,56,soft); text(287,438,"จัดส่ง +50 บาท",a="middle",b=700)
        box(16,480,358,48,warn); text(32,510,"คุณได้รับส่วนลด 10% แล้ว",14)
        text(16,570,"ยอดรวม",18,b=700); text(374,570,"710 บาท",18,a="end",b=700)
        button(760,"ดูสรุปยอด")
    elif n==2:
        rows(100)
        for y,s,h in [(388,"ชื่อ-สกุลผู้สั่ง",52),(452,"เบอร์โทร",52),(516,"ที่อยู่จัดส่ง",96)]:
            box(16,y,358,h); text(32,y+32,s,c="#777")
        button(710,"ยืนยันการจอง"); text(195,805,"กลับไปแก้ไขรายการ",c=pri,a="middle")
    else:
        box(16,100,358,200); text(195,138,"รหัสคำสั่งซื้อ",a="middle"); text(195,182,"STVC-A1B2C3",30,pri,"middle",700)
        box(95,205,200,36,warn); text(195,229,"สถานะ: รอชำระมัดจำ",14,a="middle"); text(195,275,"จัดส่งตามที่อยู่",14,a="middle")
        rows(320); button(760,"สั่งจองรายการใหม่")
    return "".join(o)+"</svg>"
for n,name in enumerate(["order","summary","confirm"],1):
    for kind in ["wireframe","mockup"]:
        open(f"design/{kind}-{n}-{name}.svg","w",encoding="utf-8").write(screen(n,kind=="wireframe"))
