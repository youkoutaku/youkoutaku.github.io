"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["9695"],{97281(e,t,a){a.r(t),a.d(t,{metadata:()=>n,default:()=>m,frontMatter:()=>s,contentTitle:()=>o,toc:()=>l,assets:()=>d});var n=JSON.parse('{"id":"ai/neural-networks-master/training/2-2-gradient-based-optimization","title":"Lesson 2.2 \u2014 Gradient-based Optimization","description":"Complete Lesson 2.2 \u2014 Objective & Curvature, GD/SGD/Mini-batch, Learning Rate Stability, Momentum, AdaGrad/RMSProp, Adam & AdamW Bias Correction, Weight Decay & LR Schedules, and Live Robot Dynamics Benchmark.","source":"@site/docs/2-ai/neural-networks-master/02-training/2-2-gradient-based-optimization.mdx","sourceDirName":"2-ai/neural-networks-master/02-training","slug":"/ai/neural-networks-master/training/2-2-gradient-based-optimization","permalink":"/notes/ai/neural-networks-master/training/2-2-gradient-based-optimization","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/02-training/2-2-gradient-based-optimization.mdx","tags":[],"version":"current","sidebarPosition":2,"frontMatter":{"title":"Lesson 2.2 \u2014 Gradient-based Optimization","description":"Complete Lesson 2.2 \u2014 Objective & Curvature, GD/SGD/Mini-batch, Learning Rate Stability, Momentum, AdaGrad/RMSProp, Adam & AdamW Bias Correction, Weight Decay & LR Schedules, and Live Robot Dynamics Benchmark.","sidebar_label":"2.2 Gradient-based Optimization","sidebar_position":2},"sidebar":"tutorialSidebar","previous":{"title":"2.1 Classification & Loss Functions","permalink":"/notes/ai/neural-networks-master/training/2-1-classification-and-loss-functions"},"next":{"title":"2.3 Training Stability","permalink":"/notes/ai/neural-networks-master/training/2-3-training-stability"}}'),i=a(74848),r=a(28453);let s={title:"Lesson 2.2 \u2014 Gradient-based Optimization",description:"Complete Lesson 2.2 \u2014 Objective & Curvature, GD/SGD/Mini-batch, Learning Rate Stability, Momentum, AdaGrad/RMSProp, Adam & AdamW Bias Correction, Weight Decay & LR Schedules, and Live Robot Dynamics Benchmark.",sidebar_label:"2.2 Gradient-based Optimization",sidebar_position:2},o,d={},l=[{value:"Objective, curvature and parameter space",id:"objective-curvature-and-parameter-space",level:2},{value:"Gradient estimates from data",id:"gradient-estimates-from-data",level:2},{value:"Stable, oscillating or divergent?",id:"stable-oscillating-or-divergent",level:2},{value:"Accumulate a direction, not just a gradient",id:"accumulate-a-direction-not-just-a-gradient",level:2},{value:"Per-coordinate gradient scaling",id:"per-coordinate-gradient-scaling",level:2},{value:"First moment, second moment and bias correction",id:"first-moment-second-moment-and-bias-correction",level:2},{value:"Separate regularization from step-size policy",id:"separate-regularization-from-step-size-policy",level:2},{value:"Engineering benchmark \xb7 robot dynamics MLP",id:"engineering-benchmark--robot-dynamics-mlp",level:2},{value:"Authoritative references",id:"authoritative-references",level:2}];function c(e){let t={code:"code",h2:"h2",p:"p",...(0,r.R)(),...e.components},{AdamMomentLab:a,AdaptiveStateLab:n,BatchSamplerLab:s,CodeLab:o,CurvatureLrLab:d,Formula:l,Intro:c,LessonGrid:m,LiveOptimBenchmarkLab:h,LrScheduleLab:u,MomentumVsGdLab:g,Panel:b,ReferenceShelf:x,SectionHead:v,WeightDecayCompareLab:f}=t;return a||p("AdamMomentLab",!0),n||p("AdaptiveStateLab",!0),s||p("BatchSamplerLab",!0),o||p("CodeLab",!0),d||p("CurvatureLrLab",!0),l||p("Formula",!0),c||p("Intro",!0),m||p("LessonGrid",!0),h||p("LiveOptimBenchmarkLab",!0),u||p("LrScheduleLab",!0),g||p("MomentumVsGdLab",!0),b||p("Panel",!0),x||p("ReferenceShelf",!0),v||p("SectionHead",!0),f||p("WeightDecayCompareLab",!0),(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(v,{number:"01",label:"OPTIMIZATION FUNDAMENTALS"}),"\n",(0,i.jsx)(t.h2,{id:"objective-curvature-and-parameter-space",children:"Objective, curvature and parameter space"}),"\n",(0,i.jsx)(c,{children:"Essential question: why does training navigate a curved parameter space rather than editing predictions directly, and why does curvature limit step size?"}),"\n",(0,i.jsx)("div",{children:(0,i.jsx)(t.p,{children:"Neural network training searches for lower loss in parameter space. Backpropagation produces\ngradients, while the optimizer maintains internal state and updates parameters. A loss landscape\nis not input data space: each point represents a full parameter vector."})}),"\n",(0,i.jsxs)(m,{children:[(0,i.jsxs)(b,{children:[(0,i.jsx)("h3",{children:"Curvature"}),(0,i.jsx)("div",{children:(0,i.jsxs)(t.p,{children:["For a quadratic model with Hessian ",(0,i.jsx)("code",{children:"diag(1, \u03BA)"})," and ",(0,i.jsx)("code",{children:"\u03BA \u2265 1"}),", the\ncondition number is ",(0,i.jsx)("code",{children:"\u03BA"}),". The steep axis limits the usable step size while the flat\naxis progresses slowly."]})}),(0,i.jsx)(l,{tex:"L(\\theta_1, \\theta_2) = \\frac{1}{2}(\\theta_1^2 + \\kappa\\theta_2^2)"})]}),(0,i.jsxs)(b,{children:[(0,i.jsx)("h3",{children:"Local vs. global"}),(0,i.jsx)("div",{children:(0,i.jsx)(t.p,{children:"A positive-definite quadratic is convex with a unique global optimum. Real MLPs are typically\nnon-convex: low loss, zero gradient, and global optimality are not equivalent."})}),(0,i.jsx)(l,{tex:"\\nabla L(\\theta^\\star) = 0 \\;\\;\\not\\!\\!\\implies \\text{global optimum}"})]})]}),"\n",(0,i.jsx)(v,{number:"02",label:"GD, SGD & MINI-BATCH"}),"\n",(0,i.jsx)(t.h2,{id:"gradient-estimates-from-data",children:"Gradient estimates from data"}),"\n",(0,i.jsx)(c,{children:"Full-batch GD uses all samples; strict SGD uses one random sample; in engineering practice, SGD usually denotes mini-batch SGD."}),"\n",(0,i.jsx)("div",{children:(0,i.jsx)(t.p,{children:"Uniform random sampling yields an unbiased gradient estimate whose variance depends on batch size.\nOne epoch is one pass through the training set, not a single parameter update."})}),"\n",(0,i.jsx)(s,{}),"\n",(0,i.jsx)(v,{number:"03",label:"LEARNING RATE"}),"\n",(0,i.jsx)(t.h2,{id:"stable-oscillating-or-divergent",children:"Stable, oscillating or divergent?"}),"\n",(0,i.jsx)(c,{children:"For a positive-definite quadratic, GD along each eigen-direction behaves like a first-order discrete linear system."}),"\n",(0,i.jsx)(l,{tex:"\\theta_{t+1, i} = (1 - \\eta \\lambda_i)\\theta_{t, i}, \\qquad |1 - \\eta \\lambda_i| < 1 \\iff 0 < \\eta < \\frac{2}{\\lambda_i}"}),"\n",(0,i.jsx)("div",{children:(0,i.jsx)(t.p,{children:"Just like discrete-time control poles, a multiplier inside the unit circle converges, and a\nnegative multiplier indicates alternating-sign oscillation. This bound applies to fixed-step GD on\nthis quadratic model, not as a universal learning-rate formula for arbitrary networks."})}),"\n",(0,i.jsx)(d,{}),"\n",(0,i.jsx)(v,{number:"04",label:"MOMENTUM"}),"\n",(0,i.jsx)(t.h2,{id:"accumulate-a-direction-not-just-a-gradient",children:"Accumulate a direction, not just a gradient"}),"\n",(0,i.jsx)(c,{children:"Heavy-ball / PyTorch SGD momentum accumulates consistent gradient directions and cancels opposing oscillations."}),"\n",(0,i.jsx)(l,{tex:"m_{t} = \\beta m_{t-1} + g_t, \\qquad \\theta_t = \\theta_{t-1} - \\eta m_t"}),"\n",(0,i.jsx)("div",{children:(0,i.jsx)(t.p,{children:"The velocity buffer turns the update into a second-order recurrence, so the plain-GD stability\ninterval no longer applies directly."})}),"\n",(0,i.jsxs)(t.p,{children:["The gradient descent and momentum paths use the same quadratic, starting point and step size. Momentum starts with zero velocity. With ",(0,i.jsx)(t.code,{children:"\u03B2 = 0"})," the two updates are identical. When ",(0,i.jsx)(t.code,{children:"\u03B2 > 0"}),", past gradients contribute to the direction and can carry a step past the minimum."]}),"\n",(0,i.jsx)(g,{}),"\n",(0,i.jsx)(v,{number:"05",label:"ADAPTIVE LEARNING RATE"}),"\n",(0,i.jsx)(t.h2,{id:"per-coordinate-gradient-scaling",children:"Per-coordinate gradient scaling"}),"\n",(0,i.jsx)(c,{children:"Squaring, square-root, and division are all performed elementwise."}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(t.p,{children:["AdaGrad accumulates all historical squared gradients, causing step sizes to shrink monotonically;\nRMSProp uses an exponential moving average so scale estimates adapt to recent gradients (following\nPyTorch's convention with ",(0,i.jsx)("code",{children:"\u03B5"})," outside the square root)."]})}),"\n",(0,i.jsx)(n,{}),"\n",(0,i.jsx)(v,{number:"06",label:"ADAM & ADAMW"}),"\n",(0,i.jsx)(t.h2,{id:"first-moment-second-moment-and-bias-correction",children:"First moment, second moment and bias correction"}),"\n",(0,i.jsx)(c,{children:"Zero-initialized moment buffers bias early estimates toward zero; dividing by 1 \u2212 \u03B2^t corrects that bias under a stationary-mean assumption."}),"\n",(0,i.jsx)(l,{tex:"\\hat{m}_t = \\frac{m_t}{1 - \\beta_1^t}, \\qquad \\hat{v}_t = \\frac{v_t}{1 - \\beta_2^t}, \\qquad \\theta_t = \\theta_{t-1} - \\eta \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}"}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(t.p,{children:["The second moment ",(0,i.jsx)("code",{children:"v"})," averages squared gradients, not centered gradient variance."," ","\n",(0,i.jsx)("code",{children:"\u03B5"})," prevents division by zero. AdamW decouples weight decay from the moment estimates."]})}),"\n",(0,i.jsx)(a,{}),"\n",(0,i.jsx)(v,{number:"07",label:"WEIGHT DECAY & SCHEDULING"}),"\n",(0,i.jsx)(t.h2,{id:"separate-regularization-from-step-size-policy",children:"Separate regularization from step-size policy"}),"\n",(0,i.jsx)(c,{children:"In plain SGD without momentum, coupled L2 and multiplicative decay are equivalent; in Adam, coupled L2 enters m and v whereas AdamW shrinks parameters separately."}),"\n",(0,i.jsx)(f,{}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(t.p,{children:["Warmup ramps the learning rate up at the start of training; cosine decay smoothly lowers it; step\ndecay drops it at milestones. Schedulers modify ",(0,i.jsx)("code",{children:"\u03B7"})," directly rather than modifying\ngradients. In PyTorch, call ",(0,i.jsx)("code",{children:"optimizer.step()"})," before ",(0,i.jsx)("code",{children:"scheduler.step()"}),"."]})}),"\n",(0,i.jsx)(u,{}),"\n",(0,i.jsx)(v,{number:"08",label:"OPTIMIZER IMPLEMENTATION"}),"\n",(0,i.jsx)(t.h2,{id:"engineering-benchmark--robot-dynamics-mlp",children:"Engineering benchmark \xb7 robot dynamics MLP"}),"\n",(0,i.jsx)(c,{children:"Using the synthetic nonlinear robot dynamics from Chapter 01, compare optimizers with the same 2 \u2192 6 \u2192 1 Tanh MLP, deterministic initialization, 64 train / 32 val samples, mini-batch order, and update budget."}),"\n",(0,i.jsx)("div",{children:(0,i.jsxs)(t.p,{children:["Default illustrative rates are SGD/Momentum ",(0,i.jsx)("code",{children:"0.03"}),", AdaGrad/RMSProp ",(0,i.jsx)("code",{children:"0.02"}),",\nand Adam/AdamW ",(0,i.jsx)("code",{children:"0.01"})," (or switch to a shared rate). Non-zero decay applies only to\nAdamW; at ",(0,i.jsx)("code",{children:"\u03BB = 0"}),", Adam and AdamW coincide. This is a teaching comparison, not a\nfully tuned ranking\u2014real research requires per-optimizer tuning, multiple seeds, an independent\ntest set, and wall-clock measurements."]})}),"\n",(0,i.jsx)(t.p,{children:"The browser runs SGD, momentum, Adam and AdamW. The Python example below also runs AdaGrad and RMSProp and checks all six update rules against PyTorch."}),"\n",(0,i.jsx)(h,{}),"\n",(0,i.jsxs)(b,{children:[(0,i.jsx)("h3",{children:"From scratch + PyTorch verification"}),(0,i.jsx)(o,{title:"Python \xb7 optimizer_verify.py",question:"Predict: why does AdamW match Adam within 1e-8 when wd = 0.0?",code:`import numpy as np
import torch
from torch import nn

# Identical deterministic data and initial parameters as the browser.
def data(n, shift):
  i = np.arange(n, dtype=np.float64) + shift
  x = 2 * np.sin(i * 1.71 + 0.2)
  u = np.cos(i * 2.13 + 0.4)
  X = np.stack([x, u], axis=1)
  return X, 0.65 * x + 0.5 * np.sin(2 * x) + 0.35 * u

H = 6
X, y = data(64, 0)
V, vy = data(32, 100)
initial = 0.35 * np.sin(np.arange(25) * 1.13 + 0.7)

# Flat layout: W1 (2,H), b1 (H,), W2 (H,), b2 (scalar).
def forward(p, X):
  a = np.tanh(X @ p[:2 * H].reshape(2, H) + p[2 * H:3 * H])
  return a @ p[3 * H:4 * H] + p[-1], a

def gradient(p, X, y):
  pred, a = forward(p, X)
  e = 2 * (pred - y) / len(y)
  dz = e[:, None] * p[3 * H:4 * H] * (1 - a * a)
  return np.r_[(X.T @ dz).ravel(), dz.sum(0), a.T @ e, e.sum()]

# State is persistent across optimizer steps; t starts at 1.
def update(p, g, m, v, t, name, lr, wd=0.0):
  if name == "SGD":
      d = g
  elif name == "Momentum":
      m = 0.9 * m + g
      d = m
  elif name == "AdaGrad":
      v = v + g * g
      d = g / (np.sqrt(v) + 1e-10)
  elif name == "RMSProp":
      v = 0.9 * v + 0.1 * g * g
      d = g / (np.sqrt(v) + 1e-8)
  else:
      m = 0.9 * m + 0.1 * g
      v = 0.999 * v + 0.001 * g * g
      d = (m / (1 - 0.9**t)) / (np.sqrt(v / (1 - 0.999**t)) + 1e-8)
  p = p * (1 - lr * wd) if name == "AdamW" else p
  return p - lr * d, m, v

rates = {"SGD": 0.03, "Momentum": 0.03, "AdaGrad": 0.02, "RMSProp": 0.02, "Adam": 0.01, "AdamW": 0.01}

def make_optimizer(name, param, lr, wd):
  if name == "SGD": return torch.optim.SGD([param], lr=lr)
  if name == "Momentum": return torch.optim.SGD([param], lr=lr, momentum=0.9)
  if name == "AdaGrad": return torch.optim.Adagrad([param], lr=lr, eps=1e-10)
  if name == "RMSProp": return torch.optim.RMSprop([param], lr=lr, alpha=0.9, eps=1e-8)
  if name == "Adam": return torch.optim.Adam([param], lr=lr)
  return torch.optim.AdamW([param], lr=lr, weight_decay=wd)

def run(name, lr, batch=16, epochs=60, wd=0.0):
  p = initial.copy()
  m = np.zeros_like(p)
  v = m.copy()
  q = nn.Parameter(torch.tensor(initial, dtype=torch.float64))
  opt = make_optimizer(name, q, lr, wd)
  t = 0
  max_err = 0.0
  for ep in range(epochs):
      order = (np.arange(len(y)) + 7 * ep) % len(y)
      for start in range(0, len(y), batch):
          ids = order[start:start + batch]
          xx, yy = X[ids], y[ids]
          t += 1
          g = gradient(p, xx, yy)
          p, m, v = update(p, g, m, v, t, name, lr, wd)
          opt.zero_grad(set_to_none=True)
          a = torch.tanh(torch.tensor(xx) @ q[:12].reshape(2, 6) + q[12:18])
          pred = a @ q[18:24] + q[24]
          loss = ((pred - torch.tensor(yy))**2).mean()
          loss.backward()
          opt.step()
          max_err = max(max_err, np.max(np.abs(p - q.detach().numpy())))
  tr = np.mean((forward(p, X)[0] - y)**2)
  va = np.mean((forward(p, V)[0] - vy)**2)
  assert max_err < 1e-8, (name, max_err)
  print(f"{name:9s} train={tr:.8f} val={va:.8f} max_parameter_error={max_err:.2e}")
  return p, tr, va, max_err

if __name__ == "__main__":
  for name, lr in rates.items():
      run(name, lr)
  run("AdamW", 0.01, wd=0.1)`,output:"All 6 manual NumPy updates match PyTorch torch.optim within 1e-8.",hint:"With wd=0, the decoupled shrinkage factor (1 - lr * wd) equals 1.0, so AdamW's update matches Adam."})]}),"\n",(0,i.jsx)(v,{number:"09",label:"REFERENCES"}),"\n",(0,i.jsx)(t.h2,{id:"authoritative-references",children:"Authoritative references"}),"\n",(0,i.jsx)(c,{children:"Core scope: SGD, Momentum, AdamW, learning rate, and weight decay. AdaGrad/RMSProp build historical intuition; second-order methods and distributed training are out of scope."}),"\n",(0,i.jsx)(x,{lesson:"2-2-gradient-based-optimization",items:[{title:"D2L Optimization Algorithms",href:"https://en.d2l.ai/chapter_optimization/index.html"},{title:"Understanding Deep Learning (Fitting Models)",href:"https://udlbook.github.io/udlbook/"},{title:"PyTorch torch.optim & schedulers",href:"https://docs.pytorch.org/docs/stable/optim.html"},{title:"Kingma & Ba (Adam)",href:"https://arxiv.org/abs/1412.6980"},{title:"Loshchilov & Hutter (AdamW)",href:"https://arxiv.org/abs/1711.05101"},{title:"Next: 2.3 Training Stability",href:"/notes/ai/neural-networks-master/training/2-3-training-stability"},{title:"Master Curriculum",href:"/notes/ai/neural-networks-master"}]})]})}function m(e={}){let{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,i.jsx)(t,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}function p(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,t,a){a.d(t,{R:()=>s,x:()=>o});var n=a(96540);let i={},r=n.createContext(i);function s(e){let t=n.useContext(r);return n.useMemo(function(){return"function"==typeof e?e(t):{...t,...e}},[t,e])}function o(e){let t;return t=e.disableParentContext?"function"==typeof e.components?e.components(i):e.components||i:s(e.components),n.createElement(r.Provider,{value:t},e.children)}}}]);