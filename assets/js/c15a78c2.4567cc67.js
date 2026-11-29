"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["4019"],{22605(e,n,a){a.r(n),a.d(n,{metadata:()=>r,default:()=>h,frontMatter:()=>s,contentTitle:()=>o,toc:()=>d,assets:()=>l});var r=JSON.parse('{"id":"ai/neural-networks-master/training/2-3-training-stability","title":"Lesson 2.3 \u2014 Training Stability","description":"Complete Lesson 2.3 \u2014 Forward/Backward Signal Propagation, Jacobian Products, Activations, Xavier & He Initialization, Gradient Clipping, BatchNorm/LayerNorm/RMSNorm, Residual Paths, and Controlled Deep MLP Experiment.","source":"@site/docs/2-ai/neural-networks-master/02-training/2-3-training-stability.mdx","sourceDirName":"2-ai/neural-networks-master/02-training","slug":"/ai/neural-networks-master/training/2-3-training-stability","permalink":"/notes/ai/neural-networks-master/training/2-3-training-stability","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/02-training/2-3-training-stability.mdx","tags":[],"version":"current","sidebarPosition":3,"frontMatter":{"title":"Lesson 2.3 \u2014 Training Stability","description":"Complete Lesson 2.3 \u2014 Forward/Backward Signal Propagation, Jacobian Products, Activations, Xavier & He Initialization, Gradient Clipping, BatchNorm/LayerNorm/RMSNorm, Residual Paths, and Controlled Deep MLP Experiment.","sidebar_label":"2.3 Training Stability","sidebar_position":3},"sidebar":"tutorialSidebar","previous":{"title":"2.2 Gradient-based Optimization","permalink":"/notes/ai/neural-networks-master/training/2-2-gradient-based-optimization"},"next":{"title":"2.4 Generalization & Model Debugging","permalink":"/notes/ai/neural-networks-master/training/2-4-generalization-and-model-debugging"}}'),i=a(74848),t=a(28453);let s={title:"Lesson 2.3 \u2014 Training Stability",description:"Complete Lesson 2.3 \u2014 Forward/Backward Signal Propagation, Jacobian Products, Activations, Xavier & He Initialization, Gradient Clipping, BatchNorm/LayerNorm/RMSNorm, Residual Paths, and Controlled Deep MLP Experiment.",sidebar_label:"2.3 Training Stability",sidebar_position:3},o,l={},d=[{value:"Signal propagation \xb7 forward &amp; backward signals",id:"signal-propagation--forward--backward-signals",level:2},{value:"Gradient flow \xb7 Jacobian products",id:"gradient-flow--jacobian-products",level:2},{value:"Activation and its local derivative",id:"activation-and-its-local-derivative",level:2},{value:"Variance propagation \xb7 Xavier &amp; He",id:"variance-propagation--xavier--he",level:2},{value:"Diagnose before clipping",id:"diagnose-before-clipping",level:2},{value:"BatchNorm, LayerNorm &amp; RMSNorm",id:"batchnorm-layernorm--rmsnorm",level:2},{value:"Identity path and gradient transport",id:"identity-path-and-gradient-transport",level:2},{value:"Controlled deep MLP \xb7 robot dynamics",id:"controlled-deep-mlp--robot-dynamics",level:2},{value:"Authoritative references",id:"authoritative-references",level:2}];function c(e){let n={code:"code",h2:"h2",p:"p",...(0,t.R)(),...e.components},{ActivationDerivLab:a,BatchNormTimelineLab:r,CodeLab:s,ConceptCompare:o,DeepSignalProfileLab:l,Flowchart:d,Formula:c,GradClipLab:h,Intro:m,LessonGrid:u,LiveStabilityBenchmarkLab:g,NormAxisLab:b,Panel:x,ReferenceShelf:f,ResidualRouteLab:y,ScalarChainLab:v,SectionHead:j}=n;return a||p("ActivationDerivLab",!0),r||p("BatchNormTimelineLab",!0),s||p("CodeLab",!0),o||p("ConceptCompare",!0),l||p("DeepSignalProfileLab",!0),d||p("Flowchart",!0),c||p("Formula",!0),h||p("GradClipLab",!0),m||p("Intro",!0),u||p("LessonGrid",!0),g||p("LiveStabilityBenchmarkLab",!0),b||p("NormAxisLab",!0),x||p("Panel",!0),f||p("ReferenceShelf",!0),y||p("ResidualRouteLab",!0),v||p("ScalarChainLab",!0),j||p("SectionHead",!0),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(j,{number:"01",label:"DEEP NETWORK TRAINING"}),"\n",(0,i.jsx)(n.h2,{id:"signal-propagation--forward--backward-signals",children:"Signal propagation \xb7 forward & backward signals"}),"\n",(0,i.jsx)(m,{children:"Essential question: why do deep networks lose or blow up signals during training, and how do initialization, normalization, and residual paths stabilize them?"}),"\n",(0,i.jsx)(d,{nodes:["Input h\u2080","W\u2081 \xb7 \u03C3","W\u2082 \xb7 \u03C3","\u2026","Layer L"]}),"\n",(0,i.jsxs)(u,{children:[(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"Forward signal"}),(0,i.jsx)("div",{children:(0,i.jsx)(n.p,{children:"If activation scales grow across layers, values saturate or overflow; if they shrink,\nfeatures collapse and become indistinguishable."})})]}),(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"Backward signal"}),(0,i.jsx)("div",{children:(0,i.jsx)(n.p,{children:"Each layer Jacobian acts on the upstream gradient, amplifying, compressing, or canceling\ndirections. Gradient magnitude alone does not equal training quality."})})]})]}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["Note on notation: mathematical derivations here use column vectors, while NumPy labs use\nbatch-first row-vector weights of shape ",(0,i.jsx)("code",{children:"(D_in, D_out)"}),". PyTorch"," ","\n",(0,i.jsx)("code",{children:"nn.Linear"})," stores transposed weights of shape ",(0,i.jsx)("code",{children:"(D_out, D_in)"}),"."]})}),"\n",(0,i.jsx)(j,{number:"02",label:"VANISHING & EXPLODING GRADIENTS"}),"\n",(0,i.jsx)(n.h2,{id:"gradient-flow--jacobian-products",children:"Gradient flow \xb7 Jacobian products"}),"\n",(0,i.jsx)(m,{children:"From a control perspective, backpropagation is a linearized perturbation system along layer depth rather than physical time dynamics."}),"\n",(0,i.jsxs)(n.p,{children:["Let the local Jacobian be ",(0,i.jsx)("code",{children:"J\u2113 = \u2202h\u2113/\u2202h\u2113\u208B\u2081"}),", with output coordinates in rows. For column gradients ",(0,i.jsx)("code",{children:"g\u2113 = \u2207h\u2113 L"}),", each backward step applies the transpose."]}),"\n",(0,i.jsx)(c,{tex:"g_{\\ell-1}=J_\\ell^\\top g_\\ell,\\qquad g_0=J_1^\\top J_2^\\top\\cdots J_L^\\top g_L"}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["If every local spectral norm is at most ",(0,i.jsx)("code",{children:"q < 1"}),", the initial gradient has\nnorm at most ",(0,i.jsx)("code",{children:"q^L ||g_L||\u2082"}),". Large local norms allow amplification; actual\namplification depends on gradient direction and the alignment across layers. In the scalar model below, ",(0,i.jsx)("code",{children:"|q| < 1"})," decays,"," ","\n",(0,i.jsx)("code",{children:"|q| > 1"})," grows, and negative values flip signs."]})}),"\n",(0,i.jsx)(v,{}),"\n",(0,i.jsx)(j,{number:"03",label:"ACTIVATION FUNCTIONS"}),"\n",(0,i.jsx)(n.h2,{id:"activation-and-its-local-derivative",children:"Activation and its local derivative"}),"\n",(0,i.jsx)(m,{children:"Inspect activation curves alongside their local derivatives to see saturation and dead-zone behavior."}),"\n",(0,i.jsx)(a,{}),"\n",(0,i.jsx)(o,{headers:["Activation","Training Characteristics"],rows:[["Sigmoid","Saturates with vanishing gradients on both tails; non-zero-centered output; suited for binary probability outputs rather than deep hidden layers."],["Tanh","Zero-centered output; saturates for large |z|."],["ReLU","Derivative is 1 on positive inputs and 0 on negative inputs; can suffer from persistently inactive units."],["GELU","Smooth nonlinearity retaining small negative values; common in Transformers, though not a guarantee of stability."]]}),"\n",(0,i.jsx)(j,{number:"04",label:"WEIGHT INITIALIZATION"}),"\n",(0,i.jsx)(n.h2,{id:"variance-propagation--xavier--he",children:"Variance propagation \xb7 Xavier & He"}),"\n",(0,i.jsx)(m,{children:"Assuming independent zero-mean weights and inputs (ignoring biases), Xavier balances forward/backward variance for near-linear activations, while He accounts for ReLU's second moment."}),"\n",(0,i.jsx)(c,{tex:"\\text{Xavier: } \\operatorname{Var}(W) = \\frac{2}{n_{\\text{in}} + n_{\\text{out}}}, \\qquad \\text{He: } \\operatorname{Var}(W) = \\frac{2}{n_{\\text{in}}}"}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["He's derivation comes from ReLU's second moment rather than output variance halving directly. For\nuniform initialization ",(0,i.jsx)("code",{children:"U(-a, a)"}),", variance is ",(0,i.jsx)("code",{children:"a\xb2/3"}),", so"," ","\n",(0,i.jsx)("code",{children:"a = \u221A(3 Var(W))"}),". Zero biases are fine, but all-zero weights fail to break symmetry."]})}),"\n",(0,i.jsx)(l,{}),"\n",(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"PyTorch initialization snippet"}),(0,i.jsx)(s,{title:"Python \xb7 nn.init",code:`import torch
from torch import nn

layer = nn.Linear(64, 64)
nn.init.xavier_uniform_(layer.weight)  # near-linear / tanh baseline
nn.init.kaiming_uniform_(layer.weight, nonlinearity="relu")  # ReLU
nn.init.zeros_(layer.bias)`})]}),"\n",(0,i.jsx)(j,{number:"05",label:"GRADIENT MONITORING"}),"\n",(0,i.jsx)(n.h2,{id:"diagnose-before-clipping",children:"Diagnose before clipping"}),"\n",(0,i.jsx)(m,{children:"Inspect per-layer activation mean, std, zero-fraction, gradient norm, and update-to-parameter norm ratio before adding gradient clipping."}),"\n",(0,i.jsx)("div",{children:(0,i.jsx)(n.p,{children:"Check data, loss, and learning rate first. Global gradient norm clipping only caps the current\nstep's gradient magnitude\u2014it cannot fix vanishing gradients and does not bound Adam's actual\nparameter update norm identically."})}),"\n",(0,i.jsxs)(n.p,{children:["For threshold ",(0,i.jsx)(n.code,{children:"C > 0"}),", clipping projects the combined gradient onto the closed Euclidean ball of radius ",(0,i.jsx)(n.code,{children:"C"}),". Gradients inside the ball, including zero, stay where they are. Increasing the hidden third component in the diagram can shorten the projected arrow even if the first two components are fixed."]}),"\n",(0,i.jsx)(h,{}),"\n",(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"PyTorch global gradient norm clipping"}),(0,i.jsx)(s,{title:"Python \xb7 clip_grad_norm_",code:`optimizer.zero_grad(set_to_none=True)
loss = criterion(model(x), y)
loss.backward()
# Returns total norm before clipping.
norm = torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0, error_if_nonfinite=True)
optimizer.step()`})]}),"\n",(0,i.jsx)(j,{number:"06",label:"NORMALIZATION"}),"\n",(0,i.jsx)(n.h2,{id:"batchnorm-layernorm--rmsnorm",children:"BatchNorm, LayerNorm & RMSNorm"}),"\n",(0,i.jsx)(m,{children:"BatchNorm reduces across the batch axis B; LayerNorm and RMSNorm reduce across the feature axis D per sample."}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["BatchNorm ",(0,i.jsx)("code",{children:"(B, D)"})," depends on other samples in the mini-batch during training and uses\nrunning statistics during evaluation. LayerNorm reduces across trailing feature dimensions per\nsample without mixing tokens. RMSNorm scales by root-mean-square without subtracting the mean\nand typically omits bias. Note that ",(0,i.jsx)("code",{children:"BatchNorm1d"})," reduces ",(0,i.jsx)("code",{children:"(N, C, L)"})," ","\nacross ",(0,i.jsx)("code",{children:"N"})," and ",(0,i.jsx)("code",{children:"L"}),"\u2014never pass ",(0,i.jsx)("code",{children:"(B, T, D)"})," directly as"," ","\n",(0,i.jsx)("code",{children:"(N, C, L)"}),"."]})}),"\n",(0,i.jsx)(b,{}),"\n",(0,i.jsx)(r,{}),"\n",(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"PyTorch normalization & clipping verification"}),(0,i.jsx)(s,{title:"Python \xb7 norm_and_clip_verify.py",code:`import torch
from torch import nn
from torch.nn import functional as F

torch.set_default_dtype(torch.float64)
x = torch.tensor([[1., 3., 6.], [2., 4., 8.], [3., 5., 10.], [4., 6., 12.]])
eps = 1e-5
for dim, layer in [
  (0, nn.BatchNorm1d(3, affine=False, eps=eps)),
  (1, nn.LayerNorm(3, elementwise_affine=False, eps=eps)),
]:
  manual = (x - x.mean(dim, keepdim=True)) / (x.var(dim, unbiased=False, keepdim=True) + eps).sqrt()
  torch.testing.assert_close(layer(x), manual)

rms = x / (x.square().mean(-1, keepdim=True) + eps).sqrt()
torch.testing.assert_close(F.rms_norm(x, (3,), eps=eps), rms)

bn = nn.BatchNorm1d(1, affine=False, momentum=0.1, eps=eps)
for batch in [torch.arange(4.)[:, None], torch.arange(2., 6.)[:, None]]:
  bn.train()
  bn(batch)
print("running stats:", bn.running_mean.item(), bn.running_var.item())
bn.eval()
print("eval:", bn(torch.arange(1., 5.)[:, None]).flatten())

p = nn.Parameter(torch.zeros(3))
p.grad = torch.tensor([3., 4., 0.])
n = nn.utils.clip_grad_norm_([p], 2.0)
assert abs(n.item() - 5) < 1e-12 and abs(p.grad.norm().item() - 2) < 1e-5
print("normalization and clipping checks passed")`,output:"normalization and clipping checks passed"})]}),"\n",(0,i.jsx)(j,{number:"07",label:"RESIDUAL CONNECTIONS"}),"\n",(0,i.jsx)(n.h2,{id:"identity-path-and-gradient-transport",children:"Identity path and gradient transport"}),"\n",(0,i.jsx)(m,{children:"A residual connection y = x + \u03B1 F(x) creates a direct identity gradient path so backpropagation does not rely solely on the nonlinear branch's derivative."}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["When ",(0,i.jsx)("code",{children:"F"}),"'s Jacobian is small, the residual block stays close to the identity; residual\nconnections require matching input and output shapes (or an explicit projection). Pre-norm vs.\npost-norm Transformer layouts are covered in Chapter 04."]})}),"\n",(0,i.jsx)(y,{}),"\n",(0,i.jsx)(j,{number:"08",label:"TRAINING STABILITY EXPERIMENT"}),"\n",(0,i.jsx)(n.h2,{id:"controlled-deep-mlp--robot-dynamics",children:"Controlled deep MLP \xb7 robot dynamics"}),"\n",(0,i.jsx)(m,{children:"Continuing the synthetic nonlinear robot system from Lessons 1.8 and 2.2 (64 train / 32 val samples, seed=42, width=6, batch=16, SGD, 60 epochs), compare initialization and residual skip connections (\u03B1=0.2, no skip on hidden layer 1)."}),"\n",(0,i.jsx)(g,{}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(n.p,{children:["Default single-seed results at 5 hidden layers: Tiny/Tanh val \u2248 ",(0,i.jsx)("code",{children:"0.97137"}),", Xavier/Tanh\n\u2248 ",(0,i.jsx)("code",{children:"0.01513"}),"; Xavier/ReLU \u2248 ",(0,i.jsx)("code",{children:"0.03114"}),", He/ReLU \u2248 ",(0,i.jsx)("code",{children:"0.03274"}),";\nXavier/Tanh residual \u2248 ",(0,i.jsx)("code",{children:"0.03039"}),". The latter two pairs do not prove He or residual is\nalways better\u2014structural changes alter the initial function, and real comparisons require multiple\nseeds, separate tuning, and an independent test set."]})}),"\n",(0,i.jsxs)(x,{children:[(0,i.jsx)("h3",{children:"Complete implementation \xb7 NumPy + PyTorch"}),(0,i.jsx)(s,{title:"Python \xb7 stability_benchmark.py",code:`import numpy as np
import torch
from torch import nn

torch.set_num_threads(1)

def init(depth, width, scheme, seed=42):
  state = seed
  def rand(shape):
      nonlocal state
      vals = []
      for _ in range(int(np.prod(shape))):
          state = (1664525 * state + 1013904223) % 2**32
          vals.append(2 * state / 2**32 - 1)
      return np.array(vals).reshape(shape)
  sizes = [2] + [width] * depth + [1]
  params = []
  for i, (a, b) in enumerate(zip(sizes, sizes[1:])):
      var = {"tiny": 0.01 / a, "large": 4 / a, "xavier": 2 / (a + b), "he": 2 / a}[scheme] if i < depth else 2 / (a + b)
      params.append([rand((a, b)) * np.sqrt(3 * var), np.zeros(b)])
  return params

def dataset(n, shift):
  i = np.arange(n) + shift
  x = 2 * np.sin(1.71 * i + 0.2)
  u = np.cos(2.13 * i + 0.4)
  return np.stack([x, u], 1), (0.65 * x + 0.5 * np.sin(2 * x) + 0.35 * u)[:, None]

def forward(p, X, act, residual):
  h = X
  cache = []
  for i, (W, b) in enumerate(p[:-1]):
      z = h @ W + b
      a = np.tanh(z) if act == "tanh" else np.maximum(0, z)
      skip = residual and i > 0
      cache.append((h, z, a, skip))
      h = h + 0.2 * a if skip else a
  return h @ p[-1][0] + p[-1][1], h, cache

def gradient(p, X, y, act, residual):
  pred, h, cache = forward(p, X, act, residual)
  g = 2 * (pred - y) / pred.size
  grads = [(h.T @ g, g.sum(0))]
  g = g @ p[-1][0].T
  for i in reversed(range(len(cache))):
      h, z, a, skip = cache[i]
      dz = g * (0.2 if skip else 1) * (1 - a * a if act == "tanh" else (z > 0))
      grads.append((h.T @ dz, dz.sum(0)))
      g = dz @ p[i][0].T + (g if skip else 0)
  return grads[::-1]

class MLP(nn.Module):
  def __init__(self, p, act, residual):
      super().__init__()
      self.layers = nn.ModuleList([nn.Linear(W.shape[0], W.shape[1], dtype=torch.float64) for W, b in p])
      self.act = act
      self.residual = residual
      with torch.no_grad():
          for l, (W, b) in zip(self.layers, p):
              l.weight.copy_(torch.tensor(W.T))
              l.bias.copy_(torch.tensor(b))

  def forward(self, x):
      for i, l in enumerate(self.layers[:-1]):
          z = l(x)
          a = torch.tanh(z) if self.act == "tanh" else torch.relu(z)
          x = x + 0.2 * a if self.residual and i > 0 else a
      return self.layers[-1](x)

def run(scheme, act, residual=False, depth=5, width=6, lr=0.025, epochs=60):
  X, y = dataset(64, 0)
  V, vy = dataset(32, 100)
  p = init(depth, width, scheme)
  model = MLP(p, act, residual)
  opt = torch.optim.SGD(model.parameters(), lr=lr)
  initial = float(np.mean((forward(p, X, act, residual)[0] - y)**2))
  err = 0.0
  for ep in range(epochs):
      order = (np.arange(len(y)) + 7 * ep) % len(y)
      for start in range(0, len(y), 16):
          ids = order[start:start + 16]
          xx, yy = X[ids], y[ids]
          grad = gradient(p, xx, yy, act, residual)
          opt.zero_grad()
          loss = ((model(torch.tensor(xx)) - torch.tensor(yy))**2).mean()
          loss.backward()
          for l, (gW, gb) in zip(model.layers, grad):
              err = max(err, np.max(np.abs(gW - l.weight.grad.numpy().T)), np.max(np.abs(gb - l.bias.grad.numpy())))
          p = [[W - lr * gW, b - lr * gb] for (W, b), (gW, gb) in zip(p, grad)]
          opt.step()
  pe = max(max(np.max(np.abs(W - l.weight.detach().numpy().T)), np.max(np.abs(b - l.bias.detach().numpy()))) for (W, b), l in zip(p, model.layers))
  tr = float(np.mean((forward(p, X, act, residual)[0] - y)**2))
  va = float(np.mean((forward(p, V, act, residual)[0] - vy)**2))
  assert err < 1e-8 and pe < 1e-8, (err, pe)
  print(scheme, act, residual, "initial", initial, "train", tr, "val", va, "grad_err", err, "param_err", pe)
  return initial, tr, va

if __name__ == "__main__":
  for cfg in [("tiny", "tanh", False), ("xavier", "tanh", False), ("xavier", "relu", False), ("he", "relu", False), ("xavier", "tanh", True)]:
      run(*cfg)`,output:"All 5 configurations match PyTorch autograd within 1e-8."})]}),"\n",(0,i.jsx)(j,{number:"09",label:"REFERENCES"}),"\n",(0,i.jsx)(n.h2,{id:"authoritative-references",children:"Authoritative references"}),"\n",(0,i.jsx)(m,{children:"This lesson isolates training stability; generalization, data leakage, Dropout, and systematic debugging follow in Lesson 2.4."}),"\n",(0,i.jsx)(f,{lesson:"2-3-training-stability",items:[{title:"Understanding Deep Learning (Ch. 7)",href:"https://udlbook.github.io/udlbook/"},{title:"D2L Numerical Stability & Init",href:"https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html"},{title:"Glorot & Bengio (2010)",href:"https://proceedings.mlr.press/v9/glorot10a.html"},{title:"He et al. (2015)",href:"https://arxiv.org/abs/1502.01852"},{title:"Ioffe & Szegedy (BatchNorm)",href:"https://arxiv.org/abs/1502.03167"},{title:"Ba et al. (LayerNorm)",href:"https://arxiv.org/abs/1607.06450"},{title:"Zhang & Sennrich (RMSNorm)",href:"https://arxiv.org/abs/1910.07467"},{title:"He et al. (ResNet)",href:"https://arxiv.org/abs/1512.03385"},{title:"PyTorch nn.init",href:"https://docs.pytorch.org/docs/stable/nn.init.html"},{title:"BatchNorm1d",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm1d.html"},{title:"LayerNorm",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.LayerNorm.html"},{title:"RMSNorm",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.RMSNorm.html"},{title:"clip_grad_norm_",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html"},{title:"Next: 2.4 Generalization & Model Debugging",href:"/notes/ai/neural-networks-master/training/2-4-generalization-and-model-debugging"},{title:"Master Curriculum",href:"/notes/ai/neural-networks-master"}]})]})}function h(e={}){let{wrapper:n}={...(0,t.R)(),...e.components};return n?(0,i.jsx)(n,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}function p(e,n){throw Error("Expected "+(n?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,n,a){a.d(n,{R:()=>s,x:()=>o});var r=a(96540);let i={},t=r.createContext(i);function s(e){let n=r.useContext(t);return r.useMemo(function(){return"function"==typeof e?e(n):{...n,...e}},[n,e])}function o(e){let n;return n=e.disableParentContext?"function"==typeof e.components?e.components(i):e.components||i:s(e.components),r.createElement(t.Provider,{value:n},e.children)}}}]);