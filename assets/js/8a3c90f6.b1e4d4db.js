"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["4232"],{16006(e,n,t){t.r(n),t.d(n,{metadata:()=>s,default:()=>p,frontMatter:()=>r,contentTitle:()=>a,toc:()=>c,assets:()=>l});var s=JSON.parse('{"id":"ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks","title":"Lesson 3.3 \u2014 Residual & Multiscale Networks","description":"Complete Lesson 3.3 \u2014 Hierarchical Features, Residual BasicBlock & Projection, ResNet-18/50 Stages, Feature Pyramids, Upsampling & ConvTranspose2d, U-Net Skip Fusion, IoU/Dice Metrics, and Mini U-Net Workspace Segmentation.","source":"@site/docs/2-ai/neural-networks-master/03-vision/3-3-residual-and-multiscale-networks.mdx","sourceDirName":"2-ai/neural-networks-master/03-vision","slug":"/ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks","permalink":"/notes/ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/03-vision/3-3-residual-and-multiscale-networks.mdx","tags":[],"version":"current","sidebarPosition":3,"frontMatter":{"title":"Lesson 3.3 \u2014 Residual & Multiscale Networks","description":"Complete Lesson 3.3 \u2014 Hierarchical Features, Residual BasicBlock & Projection, ResNet-18/50 Stages, Feature Pyramids, Upsampling & ConvTranspose2d, U-Net Skip Fusion, IoU/Dice Metrics, and Mini U-Net Workspace Segmentation.","sidebar_label":"3.3 Residual & Multiscale Networks","sidebar_position":3},"sidebar":"tutorialSidebar","previous":{"title":"3.2 Convolutional Neural Networks","permalink":"/notes/ai/neural-networks-master/vision/3-2-convolutional-neural-networks"},"next":{"title":"3.4 Self-supervised & Contrastive Learning","permalink":"/notes/ai/neural-networks-master/vision/3-4-self-supervised-and-contrastive-learning"}}'),o=t(74848),i=t(28453);let r={title:"Lesson 3.3 \u2014 Residual & Multiscale Networks",description:"Complete Lesson 3.3 \u2014 Hierarchical Features, Residual BasicBlock & Projection, ResNet-18/50 Stages, Feature Pyramids, Upsampling & ConvTranspose2d, U-Net Skip Fusion, IoU/Dice Metrics, and Mini U-Net Workspace Segmentation.",sidebar_label:"3.3 Residual & Multiscale Networks",sidebar_position:3},a,l={},c=[{value:"From local edges to global context",id:"from-local-edges-to-global-context",level:2},{value:"Addition &amp; projection shortcut",id:"addition--projection-shortcut",level:2},{value:"BasicBlock, Bottleneck &amp; stage layout",id:"basicblock-bottleneck--stage-layout",level:2},{value:"Feature Pyramid",id:"feature-pyramid",level:2},{value:"Interpolation &amp; transposed convolution",id:"interpolation--transposed-convolution",level:2},{value:"Encoder, decoder &amp; skip fusion",id:"encoder-decoder--skip-fusion",level:2},{value:"Pixel-level classification \xb7 IoU &amp; Dice",id:"pixel-level-classification--iou--dice",level:2},{value:"Engineering Lab \xb7 Robot Workspace Segmentation",id:"engineering-lab--robot-workspace-segmentation",level:2},{value:"Authoritative references &amp; learning review",id:"authoritative-references--learning-review",level:2}];function d(e){let n={code:"code",h2:"h2",p:"p",strong:"strong",...(0,i.R)(),...e.components},{CodeLab:t,FeaturePyramidLab:s,Flowchart:r,Formula:a,Intro:l,LiveMiniUnetLab:c,Panel:d,ReferenceShelf:p,ResidualBlockShapeLab:h,ResnetStageLab:m,SectionHead:f,SegIouDiceLab:g,ShortcutCompareLab:x,UnetSkipMapperLab:b,UpsampleOpsLab:v}=n;return t||u("CodeLab",!0),s||u("FeaturePyramidLab",!0),r||u("Flowchart",!0),a||u("Formula",!0),l||u("Intro",!0),c||u("LiveMiniUnetLab",!0),d||u("Panel",!0),p||u("ReferenceShelf",!0),h||u("ResidualBlockShapeLab",!0),m||u("ResnetStageLab",!0),f||u("SectionHead",!0),g||u("SegIouDiceLab",!0),x||u("ShortcutCompareLab",!0),b||u("UnetSkipMapperLab",!0),v||u("UpsampleOpsLab",!0),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(f,{number:"01",label:"HIERARCHICAL VISUAL FEATURES"}),"\n",(0,o.jsx)(n.h2,{id:"from-local-edges-to-global-context",children:"From local edges to global context"}),"\n",(0,o.jsx)(l,{children:"Essential question: how do we preserve fine spatial boundaries while aggregating deep semantic context?"}),"\n",(0,o.jsx)("div",{children:(0,o.jsx)(n.p,{children:"Deep CNNs vary spatial resolution, channel capacity, and receptive field across stages. High\nresolution preserves boundaries and localization; downsampling compresses spatial detail to reduce\ncompute; image classification needs one label per image whereas segmentation needs one label per\npixel."})}),"\n",(0,o.jsx)(f,{number:"02",label:"RESIDUAL BLOCK"}),"\n",(0,o.jsx)(n.h2,{id:"addition--projection-shortcut",children:"Addition & projection shortcut"}),"\n",(0,o.jsx)(l,{children:"Adding main branch F(x) and shortcut P(x) requires identical (B, C, H, W) shapes\u2014never rely on broadcasting to mask mismatches."}),"\n",(0,o.jsx)(h,{}),"\n",(0,o.jsx)(x,{}),"\n",(0,o.jsxs)(d,{children:[(0,o.jsx)("h3",{children:"PyTorch BasicBlock"}),(0,o.jsx)(t,{title:"Python \xb7 basic_block.py",code:`import torch
from torch import nn

class BasicBlock(nn.Module):
  def __init__(self, ci, co, stride=1):
      super().__init__()
      self.f = nn.Sequential(
          nn.Conv2d(ci, co, 3, stride, 1, bias=False),
          nn.BatchNorm2d(co),
          nn.ReLU(),
          nn.Conv2d(co, co, 3, 1, 1, bias=False),
          nn.BatchNorm2d(co),
      )
      self.p = (
          nn.Identity()
          if ci == co and stride == 1
          else nn.Sequential(nn.Conv2d(ci, co, 1, stride, bias=False), nn.BatchNorm2d(co))
      )

  def forward(self, x):
      return torch.relu(self.f(x) + self.p(x))`})]}),"\n",(0,o.jsx)(f,{number:"03",label:"RESNET ARCHITECTURE"}),"\n",(0,o.jsx)(n.h2,{id:"basicblock-bottleneck--stage-layout",children:"BasicBlock, Bottleneck & stage layout"}),"\n",(0,o.jsx)(l,{children:"ResNet-18 uses BasicBlock [2, 2, 2, 2]; ResNet-50 uses Bottleneck (1\xd71 reduce \u2192 3\xd73 \u2192 1\xd71 expand, expansion=4) with [3, 4, 6, 3] blocks."}),"\n",(0,o.jsx)(m,{}),"\n",(0,o.jsx)(f,{number:"04",label:"MULTISCALE REPRESENTATION"}),"\n",(0,o.jsx)(n.h2,{id:"feature-pyramid",children:"Feature Pyramid"}),"\n",(0,o.jsx)(l,{children:"Many fine-scale patterns can map to the same coarse feature. A high-resolution lateral connection supplies spatial information that the coarse map alone cannot identify."}),"\n",(0,o.jsx)(s,{}),"\n",(0,o.jsx)(f,{number:"05",label:"UPSAMPLING OPERATORS"}),"\n",(0,o.jsx)(n.h2,{id:"interpolation--transposed-convolution",children:"Interpolation & transposed convolution"}),"\n",(0,o.jsx)(l,{children:"Nearest and bilinear interpolation have no learnable weights; ConvTranspose2d is the linear adjoint of convolution and can introduce checkerboard artifacts under uneven overlap."}),"\n",(0,o.jsx)(v,{}),"\n",(0,o.jsxs)(d,{children:[(0,o.jsx)("h3",{children:"PyTorch interpolation & ConvTranspose2d"}),(0,o.jsx)(t,{title:"Python \xb7 upsample.py",code:`import torch
from torch import nn
from torch.nn import functional as F

x = torch.tensor([[[[1.0, 0.5], [0.25, 0.75]]]])
print(F.interpolate(x, scale_factor=2, mode="bilinear", align_corners=False))
up = nn.ConvTranspose2d(1, 1, 3, stride=2, bias=False)
with torch.no_grad():
  up.weight.copy_(torch.tensor([[[[1.0, 0.5, 1.0], [0.5, 1.0, 0.5], [1.0, 0.5, 1.0]]]]))
print(up(x).shape)  # (1, 1, 5, 5)`})]}),"\n",(0,o.jsx)(f,{number:"06",label:"U-NET ARCHITECTURE"}),"\n",(0,o.jsx)(n.h2,{id:"encoder-decoder--skip-fusion",children:"Encoder, decoder & skip fusion"}),"\n",(0,o.jsx)(l,{children:"ResNet adds shortcut features without changing channels; U-Net concatenates high-resolution encoder features with upsampled decoder features along the channel axis."}),"\n",(0,o.jsx)(r,{nodes:["Encoder C\xd7H\xd7W","Bottleneck D\xd7H/2\xd7W/2","Upsample + Skip","Decoder (C+D)\xd7H\xd7W"]}),"\n",(0,o.jsx)(b,{}),"\n",(0,o.jsx)(f,{number:"07",label:"SEMANTIC SEGMENTATION"}),"\n",(0,o.jsx)(n.h2,{id:"pixel-level-classification--iou--dice",children:"Pixel-level classification \xb7 IoU & Dice"}),"\n",(0,o.jsx)(l,{children:"Segmentation outputs logits of shape (B, C, H, W) against long targets (B, H, W). Never judge imbalanced segmentation by pixel accuracy alone."}),"\n",(0,o.jsx)(a,{tex:"\\mathrm{IoU}_c = \\frac{\\mathrm{TP}_c}{\\mathrm{TP}_c + \\mathrm{FP}_c + \\mathrm{FN}_c}, \\qquad \\mathrm{Dice}_c = \\frac{2\\,\\mathrm{TP}_c}{2\\,\\mathrm{TP}_c + \\mathrm{FP}_c + \\mathrm{FN}_c}"}),"\n",(0,o.jsxs)(n.p,{children:["For class ",(0,o.jsx)(n.code,{children:"c"}),", IoU divides the intersection of the predicted and reference masks by their union. Dice divides twice the intersection by the sum of both mask sizes. True negatives contribute to pixel accuracy, while foreground IoU and Dice depend only on the masks. If both masks are empty, the displayed ratios have zero denominator. The experiment below excludes empty-union classes from mean IoU."]}),"\n",(0,o.jsxs)(n.p,{children:["Compare ",(0,o.jsx)(n.strong,{children:"All background"})," with a shifted foreground prediction. Step through the intersection and the two types of foreground error."]}),"\n",(0,o.jsx)(g,{}),"\n",(0,o.jsx)(f,{number:"08",label:"PYTORCH IMPLEMENTATION"}),"\n",(0,o.jsx)(n.h2,{id:"engineering-lab--robot-workspace-segmentation",children:"Engineering Lab \xb7 Robot Workspace Segmentation"}),"\n",(0,o.jsx)(l,{children:"Segment 8\xd78 synthetic grayscale images into Background, 2\xd72 Target block, and Cross-shaped Obstacle using a 135-parameter Mini U-Net (24 train / 12 val)."}),"\n",(0,o.jsx)("div",{children:(0,o.jsxs)(n.p,{children:["Default PyTorch results over 160 Adam updates with class weights ",(0,o.jsx)("code",{children:"[0.12, 1, 1]"}),": Skip\nachieves validation CE ",(0,o.jsx)("code",{children:"1.090059 \u2192 0.029916"})," and ",(0,o.jsx)("code",{children:"mIoU = 0.925229"}),", vs.\nNo-Skip validation CE ",(0,o.jsx)("code",{children:"1.099799 \u2192 0.391355"})," and ",(0,o.jsx)("code",{children:"mIoU = 0.444820"}),"."]})}),"\n",(0,o.jsx)(c,{}),"\n",(0,o.jsxs)(d,{children:[(0,o.jsx)("h3",{children:"Complete PyTorch implementation (unet0303.py)"}),(0,o.jsx)(t,{title:"Python \xb7 unet0303.py",code:`import torch
from torch import nn
from torch.nn import functional as F

torch.set_num_threads(1)
torch.set_default_dtype(torch.float64)

def rng(seed):
  x = seed
  def next_value():
      nonlocal x
      x = (1664525 * x + 1013904223) % 2**32
      return x / 2**32
  return next_value

def dataset(n, seed, noise):
  r = rng(seed)
  X, Y = [], []
  for _ in range(n):
      a, b, c, d = [1 + int(5 * r()) for _ in range(4)]
      xx, yy = [], []
      for y in range(8):
          for x in range(8):
              label = 2 if abs(y - c) + abs(x - d) <= 1 else (1 if a <= y < a + 2 and b <= x < b + 2 else 0)
              yy.append(label)
              xx.append([0.15, 0.55, 0.90][label] + noise * (2 * r() - 1))
      X.append(xx)
      Y.append(yy)
  return torch.tensor(X).reshape(n, 1, 8, 8), torch.tensor(Y, dtype=torch.long).reshape(n, 8, 8)

class MiniUNet(nn.Module):
  def __init__(self, seed=3, skip=True):
      super().__init__()
      self.skip = skip
      self.enc = nn.Conv2d(1, 3, 3, padding=1)
      self.low = nn.Conv2d(3, 3, 3, padding=1)
      self.head = nn.Conv2d(6, 3, 1)
      r = rng(seed + 2000)
      with torch.no_grad():
          for layer in [self.enc, self.low, self.head]:
              layer.weight.copy_(torch.tensor([0.6 * (r() - 0.5) for _ in range(layer.weight.numel())]).reshape(layer.weight.shape))
              layer.bias.zero_()

  def forward(self, x):
      e = torch.tanh(self.enc(x))
      p = F.avg_pool2d(e, 2)
      b = torch.tanh(self.low(p))
      u = F.interpolate(b, scale_factor=2, mode="nearest")
      return self.head(torch.cat([e if self.skip else e * 0, u], dim=1))

def metrics(model, x, y):
  with torch.no_grad():
      l = model(x)
      pred = l.argmax(1)
      cm = torch.bincount((3 * y + pred).flatten(), minlength=9).reshape(3, 3)
      tp = cm.diag()
      union = cm.sum(0) + cm.sum(1) - tp
      valid = union > 0
      iou = tp[valid] / union[valid]
      return dict(loss=F.cross_entropy(l, y).item(), miou=iou.mean().item(), cm=cm.tolist())

def run(seed=3, noise=0.12, lr=0.03, updates=160, skip=True):
  x, y = dataset(24, seed, noise)
  v, t = dataset(12, seed + 1000, noise)
  m = MiniUNet(seed, skip)
  opt = torch.optim.Adam(m.parameters(), lr=lr)
  hist = []
  for k in range(updates + 1):
      if k % 10 == 0 or k == updates:
          hist.append(dict(t=k, tr=metrics(m, x, y)["loss"], **metrics(m, v, t)))
      if k == updates:
          break
      ids = torch.arange((k % 4) * 6, (k % 4 + 1) * 6)
      opt.zero_grad()
      F.cross_entropy(m(x[ids]), y[ids], weight=torch.tensor([0.12, 1.0, 1.0])).backward()
      opt.step()
  return hist

if __name__ == "__main__":
  for skip in (True, False):
      h = run(skip=skip)
      print(skip, h[0]["loss"], h[-1]["loss"], h[-1]["miou"], h[-1]["cm"])`})]}),"\n",(0,o.jsx)(f,{number:"09",label:"REFERENCES"}),"\n",(0,o.jsx)(n.h2,{id:"authoritative-references--learning-review",children:"Authoritative references & learning review"}),"\n",(0,o.jsx)(l,{children:"Next: Lesson 3.4 \u2014 Self-supervised & Contrastive Learning, moving from labels to self-supervised representation objectives."}),"\n",(0,o.jsx)(p,{lesson:"3-3-residual-and-multiscale-networks",items:[{title:"Understanding Deep Learning (Ch. 11)",href:"https://udlbook.github.io/udlbook/"},{title:"ResNet (He et al.)",href:"https://arxiv.org/abs/1512.03385"},{title:"U-Net (Ronneberger et al.)",href:"https://arxiv.org/abs/1505.04597"},{title:"Feature Pyramid Networks",href:"https://arxiv.org/abs/1612.03144"},{title:"ConvTranspose2d",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.ConvTranspose2d.html"},{title:"F.interpolate",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.interpolate.html"},{title:"CrossEntropyLoss",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html"},{title:"Next: 3.4 Self-supervised & Contrastive Learning",href:"/notes/ai/neural-networks-master/vision/3-4-self-supervised-and-contrastive-learning"},{title:"Master Curriculum",href:"/notes/ai/neural-networks-master"}]})]})}function p(e={}){let{wrapper:n}={...(0,i.R)(),...e.components};return n?(0,o.jsx)(n,{...e,children:(0,o.jsx)(d,{...e})}):d(e)}function u(e,n){throw Error("Expected "+(n?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,n,t){t.d(n,{R:()=>r,x:()=>a});var s=t(96540);let o={},i=s.createContext(o);function r(e){let n=s.useContext(i);return s.useMemo(function(){return"function"==typeof e?e(n):{...n,...e}},[n,e])}function a(e){let n;return n=e.disableParentContext?"function"==typeof e.components?e.components(o):e.components||o:r(e.components),s.createElement(i.Provider,{value:n},e.children)}}}]);