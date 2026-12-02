import sys,os,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
# separa cada foto em "resto" (sem a cor-chave) + mapa 2x2: mascara/sombra do tecido (linha 1) e do destaque (linha 2)
def ss(x,a,b): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def key(rgb,kind):
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2]; mx=rgb.max(-1)+1e-3
    if kind=='fabric':
        m=ss((g-r)/mx,.16,.42); solid=nd.binary_closing(m>.5,iterations=3)
        solid=nd.binary_opening(solid,iterations=1); m=np.where(solid,1,m*(nd.binary_dilation(solid,iterations=3)))
    else:
        c=(r-g)/mx; bias=(b-g)/mx
        m=ss(c,.22,.8)*ss(bias,-.02,.12); solid=nd.binary_closing(m>.55,iterations=2)
        m=np.where(solid,np.maximum(m,.97),m)
    return m.astype(np.float32)
def shade(rgb,m):
    core=m>.9; med=np.median(rgb[core],0); L=rgb@np.array([.299,.587,.114]); k=med@np.array([.299,.587,.114])
    return med,np.clip(L/k,0,2.5)
FRENTE={'quatro':.893,'tres':.893,'fechada-gaze':.812,'fechada-fita':.812}
def run(src,out,size,kinds,crop=None):
    im=Image.open(src).convert('RGBA')
    if crop:
        bb=Image.fromarray((np.array(im)[...,3]>40).astype(np.uint8)*255).getbbox(); im=im.crop(bb)
        s=size/max(im.size); im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    else: im=im.resize(size,Image.LANCZOS)
    a=np.array(im).astype(np.float32)/255; rgb,al=a[...,:3],a[...,3]
    h,w=al.shape; atlas=np.zeros((h*2,w*3),np.float32); rest=rgb.copy(); keys={}
    M={}
    if 'accent' in kinds: M['accent']=key(rgb,'accent')*(al>.02)
    if 'fabric' in kinds:
        f=key(rgb,'fabric')*(al>.02)
        if crop: M['fabric']=f
        else:
            # silhueta limpa: nada de pixel escuro sobrando na sombra do laco nem no contorno
            ma=M.get('accent',np.zeros_like(f)); u=nd.binary_closing((f>.4)|(ma>.4),iterations=4)
            if 'accent' in kinds: u=nd.binary_fill_holes(u)
            u=nd.binary_opening(u,iterations=3); lab,n=nd.label(u); u=lab==1+np.argmax(nd.sum(u,lab,range(1,n+1)))
            total=cv2.GaussianBlur(nd.binary_dilation(u,iterations=1).astype(np.float32),(0,0),.8)
            band=nd.binary_dilation(u,iterations=4)
            r8=cv2.inpaint((rgb[...,::-1]*255).astype(np.uint8),band.astype(np.uint8),3,cv2.INPAINT_TELEA) if 0 else None
            # fora da peca: copia o vizinho de fora mais proximo
            idx=nd.distance_transform_edt(band,return_distances=False,return_indices=True); rest=rgb[idx[0],idx[1]]
            ma=np.minimum(ma,total); M['accent']=ma if 'accent' in kinds else None; M['fabric']=total-ma
            if 'accent' not in kinds: del M['accent']
    if kinds==['accent']:
        cheia=nd.binary_dilation(nd.binary_closing(M['accent']>.45,iterations=7),iterations=2); L_=rgb@np.array([.299,.587,.114]); rosa=ss((rgb[...,0]-rgb[...,1])/(rgb.max(-1)+1e-3),.05,.15)
        M['accent']=np.maximum(M['accent'],cv2.GaussianBlur(cheia.astype(np.float32),(0,0),.8)*rosa)
    if kinds==['accent']: # vela: tira o reflexo rosa da cera e do pavio
        solid=nd.binary_opening(M['accent']>.5,iterations=2); z=cv2.GaussianBlur(nd.binary_dilation(solid,iterations=70).astype(np.float32),(0,0),14)
        g=rgb[...,1]; fix=rgb.copy(); fix[...,0]=np.minimum(rgb[...,0],g*1.05+.012); fix[...,2]=np.clip(rgb[...,2],g*.90,g*.955)
        lift=np.clip(rgb[...,0]-fix[...,0],0,1)*.45; fix+=lift[...,None]*np.array([1.03,1,.94]); rest=rgb*(1-z[...,None])+fix*z[...,None]
    for row,kind in enumerate(('fabric','accent')):
        if kind not in M: continue
        m=M[kind]; med,s=shade(rgb,m); keys[kind]=[round(float(x)*255) for x in med]
        # luz (baixa frequencia) separada da trama (alta frequencia)
        peso=m**2 if kind=='accent' else m*(1-np.minimum(1,nd.maximum_filter(M['accent'],5)*1.5) if 'accent' in M else 1)
        G=lambda x,sg:cv2.GaussianBlur(x.astype(np.float32),(0,0),sg)
        sg=3 if kind=='accent' else 13
        low=G(s*peso,sg)/(G(peso,sg)+1e-4); far=G(s*peso,30)/(G(peso,30)+1e-4); c_=np.clip(G(peso,sg)*8,0,1); low=low*c_+far*(1-c_)
        if kind=='fabric' and not crop:
            low=low/np.median(low[peso>.5]); low=np.where(low>1,1+(low-1)*.35,low)
        if kind=='accent': low=np.where(low>1,1+(low-1)*.4,low)
        high=np.where(peso>.5,s/np.maximum(low,.15),1)
        fy=FRENTE.get(os.path.basename(out))
        if fy and kind=='fabric': low=low*(1-.05*ss((np.arange(h)/h)[:,None],fy-.003,fy+.003))
        spec=np.clip(rgb.min(-1)-s*med.min()*1.25,0,1)*(.12 if kind=='accent' else (.25 if crop else 0))
        if crop or kind=='accent' and 'fabric' not in M: rest=rest*(1-m)[...,None]
        elif kind=='fabric': rest=rest*(1-np.clip(M['fabric']+M.get('accent',0),0,1))[...,None]
        rest=rest+(m*spec)[...,None]
        atlas[row*h:(row+1)*h,:w]=m; atlas[row*h:(row+1)*h,w:2*w]=low/2; atlas[row*h:(row+1)*h,2*w:]=high/2.5
    rest=np.clip(rest,0,1)
    o=np.dstack([rest,al]) if crop else rest
    os.makedirs(os.path.dirname(out),exist_ok=True)
    Image.fromarray((o*255).round().astype(np.uint8)).save(out+'.webp',quality=86,method=6)
    if kinds: Image.fromarray((np.clip(atlas,0,1)*255).round().astype(np.uint8)).save(out+'-mapa.webp',quality=82,method=6)
    print(out,(w,h),keys,os.path.getsize(out+'.webp')//1024,(os.path.getsize(out+'-mapa.webp')//1024 if kinds else 0))
    return rest,al,atlas
def tint(rest,atlas,cf,ca):
    h,w=rest.shape[:2]; o=rest.copy()
    for row,c in enumerate((cf,ca)):
        if c is None: continue
        c=np.array(c)/255; A=atlas[row*h:(row+1)*h]; m,low,d=A[:,:w],A[:,w:2*w]*2,A[:,2*w:]*2.5-1
        cl=ss(c@np.array([.299,.587,.114]),.3,.85); k=1-.7*cl; luz=np.maximum(low,.01)**(1-.2*cl)
        o+=(m*luz*(1+np.minimum(d,0)*k*.8+np.maximum(d,0)*k*.42))[...,None]*c+(m*np.maximum(d,0)*k*.045)[...,None]
    return np.clip(o,0,1)
S=(1120,1400)
if __name__=='__main__':
    P='public/personalizador' # rodar na raiz: python scripts/separar-camadas.py
    jobs=[('box','caixa/quatro',S,['fabric'],None),('box2','caixa/tres',S,['fabric'],None),('closedA','caixa/fechada-gaze',S,['fabric','accent'],None),('closedB','caixa/fechada-fita',S,['fabric','accent'],None),('velaA','vela/frangipani',S,['accent'],None),('velaB','vela/peonia',S,['accent'],None)]
    items=[('espumante',900,[]),('whisky',900,[]),('necessaire',760,['fabric']),('gravata',560,['fabric']),('caixinha',560,[]),('batom',560,[])]
    R={}
    for n,o,s,k,c in jobs: R[n]=run(f'material/{n}.png',f'{P}/{o}',s,k,c)
    for n,s,k in items:
        if os.path.exists(f'material/{n}.png'): R[n]=run(f'material/{n}.png',f'{P}/itens/{n}',s,k,True)
    sel=[('closedA',(233,225,212),(180,96,60)),('closedB',(233,225,212),(180,96,60)),('closedA',(112,44,56),(236,228,214)),('box',(233,225,212),None),('closedB',(196,177,153),(53,70,92)),('velaB',None,(201,128,136))]
    I=[cv2.resize(tint(R[n][0],R[n][2],f,a),(660,825),interpolation=cv2.INTER_AREA) for n,f,a in sel]
    Image.fromarray((np.vstack([np.hstack(I[:3]),np.hstack(I[3:])])*255).astype(np.uint8)).save('teste.jpg',quality=93)
