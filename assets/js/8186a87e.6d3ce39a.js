"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["2204"],{65739(e,n,r){r.r(n),r.d(n,{metadata:()=>i,default:()=>h,frontMatter:()=>s,contentTitle:()=>o,toc:()=>d,assets:()=>l});var i=JSON.parse('{"id":"ai/neural-networks-master/vision/3-4-self-supervised-and-contrastive-learning","title":"Lesson 3.4 \u2014 Self-supervised & Contrastive Learning","description":"Complete Lesson 3.4 \u2014 Learning Paradigms, Data Augmentation Views, L2 Normalization & Cosine Similarity, Positive/Negative Pairs, NT-Xent / InfoNCE Objective, SimCLR Architecture, Frozen Linear Probe, and ssl0304.py.","source":"@site/docs/2-ai/neural-networks-master/03-vision/3-4-self-supervised-and-contrastive-learning.mdx","sourceDirName":"2-ai/neural-networks-master/03-vision","slug":"/ai/neural-networks-master/vision/3-4-self-supervised-and-contrastive-learning","permalink":"/notes/ai/neural-networks-master/vision/3-4-self-supervised-and-contrastive-learning","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/03-vision/3-4-self-supervised-and-contrastive-learning.mdx","tags":[],"version":"current","sidebarPosition":4,"frontMatter":{"title":"Lesson 3.4 \u2014 Self-supervised & Contrastive Learning","description":"Complete Lesson 3.4 \u2014 Learning Paradigms, Data Augmentation Views, L2 Normalization & Cosine Similarity, Positive/Negative Pairs, NT-Xent / InfoNCE Objective, SimCLR Architecture, Frozen Linear Probe, and ssl0304.py.","sidebar_label":"3.4 Self-supervised & Contrastive Learning","sidebar_position":4},"sidebar":"tutorialSidebar","previous":{"title":"3.3 Residual & Multiscale Networks","permalink":"/notes/ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks"},"next":{"title":"4.1 Recurrent Neural Networks","permalink":"/notes/ai/neural-networks-master/sequence/4-1-recurrent-neural-networks"}}'),t=r(74848),a=r(28453);let s={title:"Lesson 3.4 \u2014 Self-supervised & Contrastive Learning",description:"Complete Lesson 3.4 \u2014 Learning Paradigms, Data Augmentation Views, L2 Normalization & Cosine Similarity, Positive/Negative Pairs, NT-Xent / InfoNCE Objective, SimCLR Architecture, Frozen Linear Probe, and ssl0304.py.",sidebar_label:"3.4 Self-supervised & Contrastive Learning",sidebar_position:4},o,l={},d=[{value:"From labels to self-supervision",id:"from-labels-to-self-supervision",level:2},{value:"Views &amp; invariance",id:"views--invariance",level:2},{value:"L2 normalization &amp; cosine similarity",id:"l2-normalization--cosine-similarity",level:2},{value:"Batch indexing &amp; false negatives",id:"batch-indexing--false-negatives",level:2},{value:"InfoNCE / NT-Xent \xb7 temperature &amp; symmetric gradients",id:"infonce--nt-xent--temperature--symmetric-gradients",level:2},{value:"Shared encoder, projection head &amp; robot visual encoder lab",id:"shared-encoder-projection-head--robot-visual-encoder-lab",level:2},{value:"Frozen encoder &amp; linear probe",id:"frozen-encoder--linear-probe",level:2},{value:"Complete reproducible experiment (ssl0304.py)",id:"complete-reproducible-experiment-ssl0304py",level:2},{value:"Authoritative references &amp; Chapter 03 completion",id:"authoritative-references--chapter-03-completion",level:2}];function c(e){let n={h2:"h2",p:"p",...(0,a.R)(),...e.components},{BatchSimMatrixLab:r,CodeLab:i,ConceptCompare:s,ContrastiveGradLab:o,CosineSimLab:l,Flowchart:d,Formula:c,FrozenLinearProbeLab:h,ImageAugmentLab:u,InfoNceTempLab:m,Intro:f,LiveContrastiveTrainLab:v,Panel:x,PosNegPairsLab:b,ReferenceShelf:g,SectionHead:j}=n;return r||p("BatchSimMatrixLab",!0),i||p("CodeLab",!0),s||p("ConceptCompare",!0),o||p("ContrastiveGradLab",!0),l||p("CosineSimLab",!0),d||p("Flowchart",!0),c||p("Formula",!0),h||p("FrozenLinearProbeLab",!0),u||p("ImageAugmentLab",!0),m||p("InfoNceTempLab",!0),f||p("Intro",!0),v||p("LiveContrastiveTrainLab",!0),x||p("Panel",!0),b||p("PosNegPairsLab",!0),g||p("ReferenceShelf",!0),j||p("SectionHead",!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(j,{number:"01",label:"LEARNING PARADIGMS"}),"\n",(0,t.jsx)(n.h2,{id:"from-labels-to-self-supervision",children:"From labels to self-supervision"}),"\n",(0,t.jsx)(f,{children:"Essential question: how can a network learn useful visual representations directly from unlabeled data?"}),"\n",(0,t.jsx)(s,{headers:["Paradigm","Training Signal","Example"],rows:[["Supervised","External / human labels y","Defect classification"],["Unsupervised","Data structure, no human labels","PCA, clustering"],["Self-supervised","Targets or relations constructed from data itself","AE reconstruction, Masked Prediction, SimCLR"]]}),"\n",(0,t.jsx)("div",{children:(0,t.jsxs)(n.p,{children:["Keep three distinct variables separate: ",(0,t.jsx)("code",{children:"h"})," is the downstream representation,"," ","\n",(0,t.jsx)("code",{children:"z"})," is the pretraining projection, and ",(0,t.jsx)("code",{children:"u = z / ||z||\u2082"})," is the\nL2-normalized vector used for similarity."]})}),"\n",(0,t.jsx)(j,{number:"02",label:"DATA AUGMENTATION"}),"\n",(0,t.jsx)(n.h2,{id:"views--invariance",children:"Views & invariance"}),"\n",(0,t.jsx)(f,{children:"Two independent augmentations of the same source image form a positive pair; augmentations encode task-specific invariance assumptions."}),"\n",(0,t.jsx)("div",{children:(0,t.jsx)(n.p,{children:"Never copy natural-image augmentations blindly into robotics: 90\xb0 rotation swaps vertical and\nhorizontal defect classes, and translation invariance can discard localization needed for control."})}),"\n",(0,t.jsx)(u,{}),"\n",(0,t.jsx)(j,{number:"03",label:"EMBEDDING GEOMETRY"}),"\n",(0,t.jsx)(n.h2,{id:"l2-normalization--cosine-similarity",children:"L2 normalization & cosine similarity"}),"\n",(0,t.jsx)(f,{children:"Raw dot products depend on both norm and angle; after L2 normalization, dot products equal cosine similarity in [\u22121, 1]."}),"\n",(0,t.jsx)(l,{}),"\n",(0,t.jsxs)(x,{children:[(0,t.jsx)("h3",{children:"PyTorch L2 normalization"}),(0,t.jsx)(i,{title:"Python \xb7 normalize_cosine.py",code:`import torch
import torch.nn.functional as F

z = torch.tensor([[1.0, 0.0], [2.0, 2.0]])
u = F.normalize(z, p=2, dim=-1, eps=1e-12)
print(u @ u.T)  # pairwise cosine similarities`})]}),"\n",(0,t.jsx)(j,{number:"04",label:"POSITIVE & NEGATIVE PAIRS"}),"\n",(0,t.jsx)(n.h2,{id:"batch-indexing--false-negatives",children:"Batch indexing & false negatives"}),"\n",(0,t.jsx)(f,{children:"With interleaved views [a0, b0, a1, b1, ...], anchor i has positive j = i XOR 1, self i masked out, and 2N \u2212 2 negatives."}),"\n",(0,t.jsx)("div",{children:(0,t.jsxs)(n.p,{children:["Do not confuse interleaved indexing (",(0,t.jsx)("code",{children:"i ^ 1"}),") with concatenated indexing"," ","\n",(0,t.jsx)("code",{children:"[a0..aN-1, b0..bN-1]"})," where the positive is ",(0,t.jsx)("code",{children:"(i + N) mod 2N"}),". False\nnegatives occur when distinct instances of the same underlying class act as negatives."]})}),"\n",(0,t.jsx)(b,{}),"\n",(0,t.jsx)(r,{}),"\n",(0,t.jsx)(j,{number:"05",label:"CONTRASTIVE OBJECTIVE"}),"\n",(0,t.jsx)(n.h2,{id:"infonce--nt-xent--temperature--symmetric-gradients",children:"InfoNCE / NT-Xent \xb7 temperature & symmetric gradients"}),"\n",(0,t.jsx)(f,{children:"NT-Xent frames contrastive learning as (2N\u22121)-way classification of the positive partner over masked candidates."}),"\n",(0,t.jsx)(c,{tex:"\\ell_i = -\\log \\frac{\\exp(u_i^\\top u_{i\\oplus 1} / \\tau)}{\\sum_{k \\neq i} \\exp(u_i^\\top u_k / \\tau)}"}),"\n",(0,t.jsx)("div",{children:(0,t.jsxs)(n.p,{children:["Lower temperature ",(0,t.jsx)("code",{children:"\u03C4"})," concentrates Softmax mass on the highest-scoring candidates.\nWhen all similarities are equal, loss equals ",(0,t.jsx)("code",{children:"log(2N \u2212 1)"}),". Because ",(0,t.jsx)("code",{children:"S = U U\u1D40"})," uses every"," ","\n",(0,t.jsx)("code",{children:"u"})," as both anchor and candidate, gradients sum row and column contributions and\nproject onto the unit-sphere tangent plane."]})}),"\n",(0,t.jsx)(n.p,{children:"The temperature is positive. It changes probability ratios without changing the ranking of the similarities. If a negative already outranks the positive, lowering the temperature can put more mass on that negative and increase the loss. Move the negative angle below the positive angle to reproduce this case."}),"\n",(0,t.jsx)(m,{}),"\n",(0,t.jsx)(o,{}),"\n",(0,t.jsx)(j,{number:"06",label:"SIMCLR ARCHITECTURE"}),"\n",(0,t.jsx)(n.h2,{id:"shared-encoder-projection-head--robot-visual-encoder-lab",children:"Shared encoder, projection head & robot visual encoder lab"}),"\n",(0,t.jsx)(f,{children:"60 unlabeled 8\xd78 images (12 per batch \u2192 24 views, Adam lr=0.015) train a shared 64\u21928 Tanh encoder (h) and 8\u21923 linear projector (z)."}),"\n",(0,t.jsx)(d,{nodes:["2N Views (2N,1,8,8)","Shared Encoder 64\u21928","Projector 8\u21923","L2 Norm (2N,3)","Masked NT-Xent"]}),"\n",(0,t.jsx)(v,{}),"\n",(0,t.jsx)(j,{number:"07",label:"REPRESENTATION EVALUATION"}),"\n",(0,t.jsx)(n.h2,{id:"frozen-encoder--linear-probe",children:"Frozen encoder & linear probe"}),"\n",(0,t.jsx)(f,{children:"Freeze the pretrained encoder and train only a linear classification head on limited labels to test linear separability against Random and Supervised baselines."}),"\n",(0,t.jsx)(h,{}),"\n",(0,t.jsx)("div",{children:(0,t.jsxs)(n.p,{children:["In the default flattened-MLP experiment (",(0,t.jsx)("code",{children:"3"})," labeled examples/class, 36 val images),\nfixed holdout NT-Xent drops ",(0,t.jsx)("code",{children:"3.379449 \u2192 2.792237"}),", yet frozen linear-probe validation\naccuracy is Random ",(0,t.jsx)("code",{children:"27.78%"}),", Contrastive ",(0,t.jsx)("code",{children:"25.00%"}),", Supervised"," ","\n",(0,t.jsx)("code",{children:"27.78%"}),". In this configuration, the training objective improved while the frozen\ncontrastive representation yielded one fewer correct prediction than the random encoder."]})}),"\n",(0,t.jsx)(j,{number:"08",label:"PYTORCH IMPLEMENTATION"}),"\n",(0,t.jsx)(n.h2,{id:"complete-reproducible-experiment-ssl0304py",children:"Complete reproducible experiment (ssl0304.py)"}),"\n",(0,t.jsx)(f,{children:"CPU Float64 PyTorch implementation of the synthetic dataset, augmentation, interleaved 2N indexing, training and linear probe. It produces the measured values reported here."}),"\n",(0,t.jsxs)(x,{children:[(0,t.jsx)("h3",{children:"Complete PyTorch script (ssl0304.py)"}),(0,t.jsx)(i,{title:"Python \xb7 ssl0304.py",code:`import torch
from torch import nn
from torch.nn import functional as F

torch.set_num_threads(1)
D = torch.float64

def rng(seed):
  x = seed & 0xffffffff
  def draw():
      nonlocal x
      x = (1664525 * x + 1013904223) & 0xffffffff
      return x / 4294967296
  return draw

def data(n, seed):
  r = rng(seed)
  out = []
  for i in range(n):
      y = i % 3
      a = 2 + int(4 * r())
      b = 2 + int(4 * r())
      x = []
      for k in range(64):
          h, w = divmod(k, 8)
          v = w == b and abs(h - a) <= 1
          u = h == a and abs(w - b) <= 1
          x.append((0.85 if (v if y == 0 else u if y == 1 else v or u) else 0.15) + 0.06 * (2 * r() - 1))
      out.append((x, y))
  return out

def augment(x, r, shift, noise):
  dy = int((2 * shift + 1) * r()) - shift
  dx = int((2 * shift + 1) * r()) - shift
  gain = 0.75 + 0.5 * r()
  bias = 0.16 * (r() - 0.5)
  out = []
  for k in range(64):
      h, w = divmod(k, 8)
      h -= dy
      w -= dx
      v = x[h * 8 + w] if 0 <= h < 8 and 0 <= w < 8 else 0.15
      out.append(max(0, min(1, gain * v + bias + noise * (2 * r() - 1))))
  return out

def init(seed):
  r = rng(seed + 2000)
  return [[0.4 * (r() - 0.5) if i % 2 == 0 else 0.0 for _ in range(n)] for i, n in enumerate([512, 8, 24, 3, 24, 3])]

def param(a, shape):
  return nn.Parameter(torch.tensor(a, dtype=D).reshape(shape))

def linear(x, w, b):
  return x @ w.T + b

def nt_xent(z, tau):
  u = F.normalize(z, dim=1, eps=1e-12)
  logits = (u @ u.T) / tau
  logits = logits.masked_fill(torch.eye(len(z), dtype=torch.bool), -torch.inf)
  return F.cross_entropy(logits, torch.arange(len(z)) ^ 1)

def run(seed=3, tau=0.25, shift=1, noise=0.06, updates=100, nlabel=3):
  base = init(seed)
  pre = data(60, seed)
  labeled = data(3 * nlabel, seed + 1000)
  val = data(36, seed + 2000)
  x = torch.tensor([a for a, _ in labeled], dtype=D)
  y = torch.tensor([y for _, y in labeled])
  vx = torch.tensor([a for a, _ in val], dtype=D)
  vy = torch.tensor([y for _, y in val])
  make_encoder = lambda: [param(base[0], (8, 64)), param(base[1], (8,))]
  make_head = lambda i: [param(base[i], (3, 8)), param(base[i + 1], (3,))]
  encode = lambda x_in, e: linear(x_in, *e).tanh()
  eval_r = rng(seed + 5000)
  eval_views = torch.tensor([augment(a, eval_r, shift, noise) for a, _ in data(12, seed + 3000) for _ in range(2)], dtype=D)
  e = make_encoder()
  p = make_head(2)
  opt = torch.optim.Adam(e + p, lr=0.015)
  r = rng(seed + 4000)
  hist = []
  for t in range(updates + 1):
      batch = [pre[(t * 12 + i) % 60][0] for i in range(12)]
      views = torch.tensor([augment(a, r, shift, noise) for a in batch for _ in range(2)], dtype=D)
      z = linear(encode(views, e), *p)
      loss = nt_xent(z, tau)
      if t % 10 == 0 or t == updates:
          hist.append(dict(t=t, loss=loss.item(), fixed=nt_xent(linear(encode(eval_views, e), *p), tau).item()))
      if t == updates:
          break
      opt.zero_grad()
      loss.backward()
      opt.step()
  sup = make_encoder()
  sh = make_head(4)
  opt = torch.optim.Adam(sup + sh, lr=0.02)
  for _ in range(80):
      opt.zero_grad()
      F.cross_entropy(linear(encode(x, sup), *sh), y).backward()
      opt.step()
  results = []
  for name, enc in [("Random", make_encoder()), ("Contrastive", e), ("Supervised", sup)]:
      with torch.no_grad():
          h, vh = encode(x, enc), encode(vx, enc)
      head = make_head(4)
      opt = torch.optim.Adam(head, lr=0.03)
      for _ in range(80):
          opt.zero_grad()
          F.cross_entropy(linear(h, *head), y).backward()
          opt.step()
      with torch.no_grad():
          logits = linear(vh, *head)
          acc = (logits.argmax(1) == vy).double().mean().item()
      results.append((name, acc))
  return hist, results

if __name__ == "__main__":
  hist, results = run()
  print("Fixed holdout NT-Xent:", hist[0]["fixed"], "->", hist[-1]["fixed"])
  print("Probe acc:", results)`})]}),"\n",(0,t.jsx)(j,{number:"09",label:"REFERENCES"}),"\n",(0,t.jsx)(n.h2,{id:"authoritative-references--chapter-03-completion",children:"Authoritative references & Chapter 03 completion"}),"\n",(0,t.jsxs)(f,{children:["Chapter 03: 0301 Autoencoders \u2192 0302 CNNs \u2192 0303 ResNet & U-Net \u2192 0304 Self-supervised Learning. Next: ",(0,t.jsx)("a",{href:"/notes/ai/neural-networks-master/sequence/4-1-recurrent-neural-networks",children:"Lesson 4.1 \u2014 Recurrent Neural Networks"}),"."]}),"\n",(0,t.jsx)(g,{lesson:"3-4-self-supervised-and-contrastive-learning",items:[{title:"SimCLR (Chen et al., 2020)",href:"https://proceedings.mlr.press/v119/chen20j.html"},{title:"Contrastive Predictive Coding (InfoNCE)",href:"https://arxiv.org/abs/1807.03748"},{title:"Understanding Deep Learning",href:"https://udlbook.github.io/udlbook/"},{title:"F.normalize",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.normalize.html"},{title:"F.cross_entropy",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.cross_entropy.html"},{title:"Master Curriculum",href:"/notes/ai/neural-networks-master"}]})]})}function h(e={}){let{wrapper:n}={...(0,a.R)(),...e.components};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(c,{...e})}):c(e)}function p(e,n){throw Error("Expected "+(n?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,n,r){r.d(n,{R:()=>s,x:()=>o});var i=r(96540);let t={},a=i.createContext(t);function s(e){let n=i.useContext(a);return i.useMemo(function(){return"function"==typeof e?e(n):{...n,...e}},[n,e])}function o(e){let n;return n=e.disableParentContext?"function"==typeof e.components?e.components(t):e.components||t:s(e.components),i.createElement(a.Provider,{value:n},e.children)}}}]);