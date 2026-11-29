"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["3196"],{60316(e,n,i){i.r(n),i.d(n,{metadata:()=>t,default:()=>h,frontMatter:()=>s,contentTitle:()=>o,toc:()=>d,assets:()=>l});var t=JSON.parse('{"id":"ai/neural-networks-master/vision/3-2-convolutional-neural-networks","title":"Lesson 3.2 \u2014 Convolutional Neural Networks","description":"Complete Lesson 3.2 \u2014 Image NCHW Tensors, Sliding Window Cross-Correlation, Edge Filters, Padding/Stride/Dilation, Multi-channel Feature Maps, Pooling, Receptive Field, and Industrial Visual Inspection CNN.","source":"@site/docs/2-ai/neural-networks-master/03-vision/3-2-convolutional-neural-networks.mdx","sourceDirName":"2-ai/neural-networks-master/03-vision","slug":"/ai/neural-networks-master/vision/3-2-convolutional-neural-networks","permalink":"/notes/ai/neural-networks-master/vision/3-2-convolutional-neural-networks","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/03-vision/3-2-convolutional-neural-networks.mdx","tags":[],"version":"current","sidebarPosition":2,"frontMatter":{"title":"Lesson 3.2 \u2014 Convolutional Neural Networks","description":"Complete Lesson 3.2 \u2014 Image NCHW Tensors, Sliding Window Cross-Correlation, Edge Filters, Padding/Stride/Dilation, Multi-channel Feature Maps, Pooling, Receptive Field, and Industrial Visual Inspection CNN.","sidebar_label":"3.2 Convolutional Neural Networks","sidebar_position":2},"sidebar":"tutorialSidebar","previous":{"title":"3.1 Representation & Autoencoders","permalink":"/notes/ai/neural-networks-master/vision/3-1-representation-and-autoencoders"},"next":{"title":"3.3 Residual & Multiscale Networks","permalink":"/notes/ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks"}}'),a=i(74848),r=i(28453);let s={title:"Lesson 3.2 \u2014 Convolutional Neural Networks",description:"Complete Lesson 3.2 \u2014 Image NCHW Tensors, Sliding Window Cross-Correlation, Edge Filters, Padding/Stride/Dilation, Multi-channel Feature Maps, Pooling, Receptive Field, and Industrial Visual Inspection CNN.",sidebar_label:"3.2 Convolutional Neural Networks",sidebar_position:2},o,l={},d=[{value:"Pixel, channel &amp; tensor",id:"pixel-channel--tensor",level:2},{value:"Sliding window &amp; cross-correlation",id:"sliding-window--cross-correlation",level:2},{value:"Spatial shape \xb7 exact output size derivation",id:"spatial-shape--exact-output-size-derivation",level:2},{value:"Multi-channel feature maps",id:"multi-channel-feature-maps",level:2},{value:"Pooling \xb7 spatial downsampling",id:"pooling--spatial-downsampling",level:2},{value:"Receptive field &amp; hierarchical features",id:"receptive-field--hierarchical-features",level:2},{value:"Shape, parameters &amp; gradient flow",id:"shape-parameters--gradient-flow",level:2},{value:"Engineering Lab \xb7 Industrial Visual Inspection",id:"engineering-lab--industrial-visual-inspection",level:2},{value:"Authoritative references &amp; learning review",id:"authoritative-references--learning-review",level:2}];function c(e){let n={code:"code",h2:"h2",p:"p",...(0,r.R)(),...e.components},{CodeLab:i,ConceptCompare:t,EdgeFilterPlaygroundLab:s,Flowchart:o,Formula:l,Intro:d,KernelConvLab:c,LiveCnnInspectionLab:h,MultiChannelConvLab:p,PadStrideDilationLab:m,Panel:x,PoolingOperatorLab:g,ReceptiveFieldLab:f,ReferenceShelf:v,RgbImageTensorLab:w,SectionHead:j}=n;return i||u("CodeLab",!0),t||u("ConceptCompare",!0),s||u("EdgeFilterPlaygroundLab",!0),o||u("Flowchart",!0),l||u("Formula",!0),d||u("Intro",!0),c||u("KernelConvLab",!0),h||u("LiveCnnInspectionLab",!0),p||u("MultiChannelConvLab",!0),m||u("PadStrideDilationLab",!0),x||u("Panel",!0),g||u("PoolingOperatorLab",!0),f||u("ReceptiveFieldLab",!0),v||u("ReferenceShelf",!0),w||u("RgbImageTensorLab",!0),j||u("SectionHead",!0),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(j,{number:"01",label:"IMAGE REPRESENTATION"}),"\n",(0,a.jsx)(n.h2,{id:"pixel-channel--tensor",children:"Pixel, channel & tensor"}),"\n",(0,a.jsx)(d,{children:"Essential question: how do CNNs preserve 2D spatial neighborhood structure while sharing parameters across locations?"}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(n.p,{children:["An image is a sampled 2D spatial signal rather than an unstructured flat vector. PyTorch"," ","\n",(0,a.jsx)("code",{children:"Conv2d"})," expects ",(0,a.jsx)("code",{children:"NCHW"})," layout: Batch, Channel, Height, Width. Converting\nan ",(0,a.jsx)("code",{children:"HWC"})," image to ",(0,a.jsx)("code",{children:"NCHW"})," requires ",(0,a.jsx)("code",{children:"permute"}),", never"," ","\n",(0,a.jsx)("code",{children:"reshape"}),"."]})}),"\n",(0,a.jsx)(w,{}),"\n",(0,a.jsxs)(x,{children:[(0,a.jsx)("h3",{children:"HWC to NCHW layout conversion"}),(0,a.jsx)(i,{title:"Python \xb7 hwc_to_nchw.py",code:`import torch

image = torch.rand(32, 64, 3)  # HWC
x = image.permute(2, 0, 1).unsqueeze(0)  # (1, 3, 32, 64)`})]}),"\n",(0,a.jsx)(j,{number:"02",label:"CONVOLUTION OPERATION"}),"\n",(0,a.jsx)(n.h2,{id:"sliding-window--cross-correlation",children:"Sliding window & cross-correlation"}),"\n",(0,a.jsx)(d,{children:"Convolutional layers combine local connectivity and weight sharing; deep learning frameworks compute cross-correlation (without flipping the kernel)."}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(n.p,{children:"Each spatial window computes a dot product with the kernel (connecting directly to Lesson 1.4).\nSobel X responds to horizontal intensity changes (vertical edges), Sobel Y responds to vertical\nchanges, Mean blur smooths, and Laplacian detects second-order changes. In CNNs, kernel weights\nare learned from loss gradients rather than hand-crafted."})}),"\n",(0,a.jsxs)(n.p,{children:["For the lab's single-channel input, stride 1, and zero padding width, each output\ncoordinate ",(0,a.jsx)(n.code,{children:"(r, c)"})," fixes the upper-left corner of an input patch. The kernel\nindices ",(0,a.jsx)(n.code,{children:"(u, v)"})," are offsets within that patch. The demonstration uses zero bias."]}),"\n",(0,a.jsx)(l,{tex:"Y_{r,c}=\\sum_{u=0}^{K_h-1}\\sum_{v=0}^{K_w-1}X_{r+u,c+v}\\,K_{u,v}"}),"\n",(0,a.jsx)(c,{}),"\n",(0,a.jsx)(s,{}),"\n",(0,a.jsx)(j,{number:"03",label:"PADDING, STRIDE & DILATION"}),"\n",(0,a.jsx)(n.h2,{id:"spatial-shape--exact-output-size-derivation",children:"Spatial shape \xb7 exact output size derivation"}),"\n",(0,a.jsx)(d,{children:"Effective kernel size under dilation D is D(K \u2212 1) + 1, not K \xd7 D."}),"\n",(0,a.jsx)(l,{tex:"H_{\\text{out}} = \\left\\lfloor \\frac{H + 2P - \\big(D(K - 1) + 1\\big)}{S} \\right\\rfloor + 1"}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(n.p,{children:["If the effective kernel exceeds the padded input, no valid window exists and PyTorch raises an\nerror. When ",(0,a.jsx)("code",{children:"stride = 1"})," and ",(0,a.jsx)("code",{children:"K_eff"})," is odd, symmetric padding"," ","\n",(0,a.jsx)("code",{children:"P = (K_eff \u2212 1) / 2"})," preserves spatial size."]})}),"\n",(0,a.jsxs)(n.p,{children:["With symmetric padding width ",(0,a.jsx)(n.code,{children:"P"}),", there are ",(0,a.jsx)(n.code,{children:"H + 2P"})," available positions. The last sampled tap is ",(0,a.jsx)(n.code,{children:"D(K\u22121)"})," positions from the first. For an output index ",(0,a.jsx)(n.code,{children:"j"}),", the tap positions in original input coordinates are ",(0,a.jsx)(n.code,{children:"jS\u2212P+kD"}),". Read indices outside the original input as zero. Check how increasing stride moves the entire window, while increasing dilation spreads its taps."]}),"\n",(0,a.jsx)(m,{}),"\n",(0,a.jsx)(j,{number:"04",label:"MULTI-CHANNEL CONVOLUTION"}),"\n",(0,a.jsx)(n.h2,{id:"multi-channel-feature-maps",children:"Multi-channel feature maps"}),"\n",(0,a.jsx)(d,{children:"Each output filter has C_in 2D kernel slices, sums cross-correlations across all input channels, and adds one scalar bias."}),"\n",(0,a.jsx)(n.p,{children:"For an ungrouped convolution with a trainable bias per output channel, the parameter count includes those biases. The MAC count below covers kernel products and their accumulation for one sample, excluding bias addition."}),"\n",(0,a.jsx)(l,{tex:"\\text{Params} = C_{\\text{out}} \\left( C_{\\text{in}} K_h K_w + 1 \\right), \\qquad \\text{MACs/sample} = C_{\\text{out}} C_{\\text{in}} K_h K_w H_{\\text{out}} W_{\\text{out}}"}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(n.p,{children:["Parameter count in standard convolution (",(0,a.jsx)("code",{children:"groups = 1"}),") is independent of input image\nsize, while compute scales with output spatial resolution."]})}),"\n",(0,a.jsx)(p,{}),"\n",(0,a.jsx)(j,{number:"05",label:"POOLING & DOWNSAMPLING"}),"\n",(0,a.jsx)(n.h2,{id:"pooling--spatial-downsampling",children:"Pooling \xb7 spatial downsampling"}),"\n",(0,a.jsx)(d,{children:"MaxPool routes gradients to the winning maximum index; AvgPool distributes gradients uniformly across the window."}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(n.p,{children:"Global Average Pooling (GAP) averages each feature map into a single scalar, shrinking the\nclassification head parameter count and reducing sensitivity to object position\u2014though boundary\neffects, stride, and padding still prevent exact translation invariance."})}),"\n",(0,a.jsx)(g,{}),"\n",(0,a.jsx)(j,{number:"06",label:"RECEPTIVE FIELD"}),"\n",(0,a.jsx)(n.h2,{id:"receptive-field--hierarchical-features",children:"Receptive field & hierarchical features"}),"\n",(0,a.jsx)(d,{children:"Two stacked 3\xd73 stride-1 convolutions yield a 5\xd75 theoretical receptive field, not 6\xd76."}),"\n",(0,a.jsx)(l,{tex:"r_\\ell = r_{\\ell-1} + \\big(D_\\ell (K_\\ell - 1)\\big)\\, j_{\\ell-1}, \\qquad j_\\ell = j_{\\ell-1} S_\\ell"}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(n.p,{children:"The theoretical receptive field bounds which input pixels can possibly affect an output, whereas\nthe effective receptive field measures which pixels have significant gradient influence."})}),"\n",(0,a.jsx)(f,{}),"\n",(0,a.jsx)(j,{number:"07",label:"CNN ARCHITECTURE"}),"\n",(0,a.jsx)(n.h2,{id:"shape-parameters--gradient-flow",children:"Shape, parameters & gradient flow"}),"\n",(0,a.jsx)(d,{children:"Minimal trainable CNN: Conv2d(1, F, 3) \u2192 ReLU \u2192 GAP \u2192 Linear(F, 3)."}),"\n",(0,a.jsx)(o,{nodes:["Input (B,1,8,8)","Conv + ReLU (B,F,6,6)","GAP (B,F)","Linear (B,3)"]}),"\n",(0,a.jsx)(t,{headers:["Layer","Output Shape (F=4)","Parameters"],rows:[["Conv2d(1, 4, 3)","(B, 4, 6, 6)","40"],["ReLU / GAP","(B, 4)","0"],["Linear(4, 3)","(B, 3)","15"]]}),"\n",(0,a.jsx)(j,{number:"08",label:"CNN FROM SCRATCH"}),"\n",(0,a.jsx)(n.h2,{id:"engineering-lab--industrial-visual-inspection",children:"Engineering Lab \xb7 Industrial Visual Inspection"}),"\n",(0,a.jsx)(d,{children:"Classify 8\xd78 synthetic grayscale images into Normal, Vertical defect, or Horizontal defect using 48 training and 24 validation images."}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(n.p,{children:["Default PyTorch result over 100 Adam updates (",(0,a.jsx)("code",{children:"F=4"}),", ",(0,a.jsx)("code",{children:"lr=0.03"}),","," ","\n",(0,a.jsx)("code",{children:"noise=0.12"}),"): validation CE drops ",(0,a.jsx)("code",{children:"1.092172 \u2192 0.026326"})," with"," ","\n",(0,a.jsx)("code",{children:"24/24"})," validation accuracy. Real industrial vision requires splitting by part/batch\nand testing under realistic illumination and defect variations."]})}),"\n",(0,a.jsx)(n.p,{children:"The browser trains the same small architecture with full-batch Adam on the synthetic split.\nIt keeps 11 checkpoints so you can inspect the same validation image and feature channel\nacross training. Each feature map uses its own brightness scale. Compare the spatial pattern\nin the map and the probability bars for the output."}),"\n",(0,a.jsx)(h,{}),"\n",(0,a.jsxs)(x,{children:[(0,a.jsx)("h3",{children:"Complete implementation \xb7 NumPy + PyTorch (industrial_cnn.py)"}),(0,a.jsx)(i,{title:"Python \xb7 industrial_cnn.py",code:`import numpy as np
import torch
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
  for i in range(n):
      c = i % 3
      p = 1 + int(6 * r())
      a = []
      for y in range(8):
          for x in range(8):
              defect = (c == 1 and x == p) or (c == 2 and y == p)
              a.append(0.2 + 0.7 * defect + noise * (2 * r() - 1))
      X.append(a)
      Y.append(c)
  return torch.tensor(X).reshape(n, 1, 8, 8), torch.tensor(Y, dtype=torch.long)

def xcorr_numpy(x, w, b, stride=1, padding=0, dilation=1):
  x = np.pad(x, ((0, 0), (padding, padding), (padding, padding)))
  co, ci, kh, kw = w.shape
  oh = (x.shape[1] - dilation * (kh - 1) - 1) // stride + 1
  ow = (x.shape[2] - dilation * (kw - 1) - 1) // stride + 1
  if min(oh, ow) < 1:
      raise ValueError("invalid spatial shape")
  y = np.zeros((co, oh, ow))
  for o in range(co):
      for i in range(oh):
          for j in range(ow):
              patch = x[:, i * stride:i * stride + dilation * (kh - 1) + 1:dilation, j * stride:j * stride + dilation * (kw - 1) + 1:dilation]
              y[o, i, j] = (patch * w[o]).sum() + b[o]
  return y

class TinyCNN(nn.Module):
  def __init__(self, filters, seed):
      super().__init__()
      self.conv = nn.Conv2d(1, filters, 3)
      self.head = nn.Linear(filters, 3)
      r = rng(seed + 2000)
      with torch.no_grad():
          for p in [self.conv.weight, self.head.weight]:
              p.copy_(torch.tensor([0.8 * (r() - 0.5) for _ in range(p.numel())]).reshape(p.shape))
          self.conv.bias.zero_()
          self.head.bias.zero_()

  def forward(self, x):
      return self.head(F.relu(self.conv(x)).mean(dim=(2, 3)))

def run(seed=3, filters=4, noise=0.12, lr=0.03, updates=100):
  X, Y = dataset(48, seed, noise)
  V, T = dataset(24, seed + 1000, noise)
  model = TinyCNN(filters, seed)
  opt = torch.optim.Adam(model.parameters(), lr=lr)
  hist = []
  for t in range(updates + 1):
      if t % 10 == 0 or t == updates:
          with torch.no_grad():
              a, b = model(X), model(V)
              pred = b.argmax(1)
              cm = torch.bincount(3 * T + pred, minlength=9).reshape(3, 3)
              hist.append(dict(t=t, tr=F.cross_entropy(a, Y).item(), va=F.cross_entropy(b, T).item(), acc=(pred == T).double().mean().item(), cm=cm.tolist()))
      if t == updates:
          break
      opt.zero_grad(set_to_none=True)
      F.cross_entropy(model(X), Y).backward()
      opt.step()
  return model, hist

if __name__ == "__main__":
  X, _ = dataset(3, 3, 0.12)
  m, h = run()
  for s, p, d in [(1, 0, 1), (2, 1, 1), (1, 2, 2)]:
      manual = xcorr_numpy(X[0].numpy(), m.conv.weight.detach().numpy(), m.conv.bias.detach().numpy(), s, p, d)
      actual = F.conv2d(X[:1], m.conv.weight, m.conv.bias, stride=s, padding=p, dilation=d)[0].detach().numpy()
      np.testing.assert_allclose(manual, actual, atol=1e-12)
  for r in [h[0], h[-1]]:
      print(r)`,output:"xcorr_numpy matches F.conv2d within 1e-12 across stride/padding/dilation."})]}),"\n",(0,a.jsx)(j,{number:"09",label:"REFERENCES"}),"\n",(0,a.jsx)(n.h2,{id:"authoritative-references--learning-review",children:"Authoritative references & learning review"}),"\n",(0,a.jsx)(d,{children:"Next: Lesson 3.3 \u2014 Residual & Multiscale Networks (ResNet, FPN, U-Net, and pixel-level segmentation)."}),"\n",(0,a.jsx)(v,{lesson:"3-2-convolutional-neural-networks",items:[{title:"Understanding Deep Learning (Ch. 10)",href:"https://udlbook.github.io/udlbook/"},{title:"D2L Convolutional Neural Networks",href:"https://d2l.ai/chapter_convolutional-neural-networks/index.html"},{title:"PyTorch Conv2d",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.Conv2d.html"},{title:"PyTorch MaxPool2d",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.MaxPool2d.html"},{title:"Stanford CS231n CNN Notes",href:"https://cs231n.github.io/convolutional-networks/"},{title:"LeCun et al. (1998)",href:"https://doi.org/10.1109/5.726791"},{title:"Next: 3.3 Residual & Multiscale Networks",href:"/notes/ai/neural-networks-master/vision/3-3-residual-and-multiscale-networks"},{title:"Master Curriculum",href:"/notes/ai/neural-networks-master"}]})]})}function h(e={}){let{wrapper:n}={...(0,r.R)(),...e.components};return n?(0,a.jsx)(n,{...e,children:(0,a.jsx)(c,{...e})}):c(e)}function u(e,n){throw Error("Expected "+(n?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,n,i){i.d(n,{R:()=>s,x:()=>o});var t=i(96540);let a={},r=t.createContext(a);function s(e){let n=t.useContext(r);return t.useMemo(function(){return"function"==typeof e?e(n):{...n,...e}},[n,e])}function o(e){let n;return n=e.disableParentContext?"function"==typeof e.components?e.components(a):e.components||a:s(e.components),t.createElement(r.Provider,{value:n},e.children)}}}]);