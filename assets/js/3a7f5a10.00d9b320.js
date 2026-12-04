"use strict";(self.webpackChunkmy_website=self.webpackChunkmy_website||[]).push([["4958"],{89750(e,t,n){n.r(t),n.d(t,{metadata:()=>i,default:()=>h,frontMatter:()=>o,contentTitle:()=>s,toc:()=>d,assets:()=>l});var i=JSON.parse('{"id":"ai/neural-networks-master/training/2-4-generalization-and-model-debugging","title":"Lesson 2.4 \u2014 Generalization & Model Debugging","description":"Complete Lesson 2.4 \u2014 Empirical vs. Expected Risk, Trajectory Splitting, Capacity & Bias-Variance, L1/L2 & Dropout, Early Stopping, Leakage & Distribution Shift, and Controlled Fault Injection.","source":"@site/docs/2-ai/neural-networks-master/02-training/2-4-generalization-and-model-debugging.mdx","sourceDirName":"2-ai/neural-networks-master/02-training","slug":"/ai/neural-networks-master/training/2-4-generalization-and-model-debugging","permalink":"/notes/ai/neural-networks-master/training/2-4-generalization-and-model-debugging","draft":false,"unlisted":false,"editUrl":"https://github.com/youkoutaku/docusaurus-youkoutaku/tree/main/docs/2-ai/neural-networks-master/02-training/2-4-generalization-and-model-debugging.mdx","tags":[],"version":"current","sidebarPosition":4,"frontMatter":{"title":"Lesson 2.4 \u2014 Generalization & Model Debugging","description":"Complete Lesson 2.4 \u2014 Empirical vs. Expected Risk, Trajectory Splitting, Capacity & Bias-Variance, L1/L2 & Dropout, Early Stopping, Leakage & Distribution Shift, and Controlled Fault Injection.","sidebar_label":"2.4 Generalization & Model Debugging","sidebar_position":4},"sidebar":"tutorialSidebar","previous":{"title":"2.3 Training Stability","permalink":"/notes/ai/neural-networks-master/training/2-3-training-stability"},"next":{"title":"2.5 Probability & Statistical Learning","permalink":"/notes/ai/neural-networks-master/training/2-5-probability-and-statistical-learning"}}'),a=n(74848),r=n(28453);let o={title:"Lesson 2.4 \u2014 Generalization & Model Debugging",description:"Complete Lesson 2.4 \u2014 Empirical vs. Expected Risk, Trajectory Splitting, Capacity & Bias-Variance, L1/L2 & Dropout, Early Stopping, Leakage & Distribution Shift, and Controlled Fault Injection.",sidebar_label:"2.4 Generalization & Model Debugging",sidebar_position:4},s,l={},d=[{value:"Risk \xb7 training objective vs. true risk",id:"risk--training-objective-vs-true-risk",level:2},{value:"Dataset splitting \xb7 prevent evaluation contamination",id:"dataset-splitting--prevent-evaluation-contamination",level:2},{value:"Model capacity \xb7 underfitting and overfitting",id:"model-capacity--underfitting-and-overfitting",level:2},{value:"Regularization \xb7 L1/L2 shrinkage &amp; Dropout",id:"regularization--l1l2-shrinkage--dropout",level:2},{value:"Early stopping \xb7 select checkpoint on validation",id:"early-stopping--select-checkpoint-on-validation",level:2},{value:"Data leakage &amp; distribution shift",id:"data-leakage--distribution-shift",level:2},{value:"Model debugging \xb7 controlled fault injection",id:"model-debugging--controlled-fault-injection",level:2},{value:"References \xb7 authoritative reading &amp; chapter continuity",id:"references--authoritative-reading--chapter-continuity",level:2}];function c(e){let t={code:"code",h2:"h2",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...(0,r.R)(),...e.components},{BiasVarianceLab:n,CodeLab:i,ConceptCompare:o,DropoutPlayerLab:s,EarlyStoppingLab:l,EmpiricalRiskLab:d,Formula:c,Intro:h,L1L2ShrinkageLab:p,LeakageShiftLab:u,LiveFaultInjectionLab:m,NoteOutline:f,Panel:x,ReferenceShelf:b,SectionHead:j,TrajectorySplitLab:v}=t;return n||g("BiasVarianceLab",!0),i||g("CodeLab",!0),o||g("ConceptCompare",!0),s||g("DropoutPlayerLab",!0),l||g("EarlyStoppingLab",!0),d||g("EmpiricalRiskLab",!0),c||g("Formula",!0),h||g("Intro",!0),p||g("L1L2ShrinkageLab",!0),u||g("LeakageShiftLab",!0),m||g("LiveFaultInjectionLab",!0),f||g("NoteOutline",!0),x||g("Panel",!0),b||g("ReferenceShelf",!0),j||g("SectionHead",!0),v||g("TrajectorySplitLab",!0),(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(f,{}),"\n",(0,a.jsx)(j,{number:"01",label:"EMPIRICAL VS. EXPECTED RISK"}),"\n",(0,a.jsx)(t.h2,{id:"risk--training-objective-vs-true-risk",children:"Risk \xb7 training objective vs. true risk"}),"\n",(0,a.jsx)(h,{children:"Essential question: why does low training loss not guarantee generalization, and how do we isolate data leakage from optimization bugs?"}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(t.p,{children:"The training set is only a finite sample from the data distribution. Empirical risk is the sample\naverage, whereas expected risk is the model's average loss over the target distribution. Under\nIID sampling for a fixed model, sample mean is unbiased, but selecting a model on the same\ntraining set introduces selection bias."})}),"\n",(0,a.jsx)(d,{}),"\n",(0,a.jsx)(j,{number:"02",label:"DATASET SPLITTING"}),"\n",(0,a.jsx)(t.h2,{id:"dataset-splitting--prevent-evaluation-contamination",children:"Dataset splitting \xb7 prevent evaluation contamination"}),"\n",(0,a.jsxs)(t.p,{children:["Suppose deployment means predicting the next state on a ",(0,a.jsx)(t.strong,{children:"new robot run"}),". A validation row can have a unique row number and still contain measurements the model has already seen. Track raw record IDs through the windowing step."]}),"\n",(0,a.jsxs)(t.table,{children:[(0,a.jsx)(t.thead,{children:(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.th,{children:"Window from run T0"}),(0,a.jsx)(t.th,{style:{textAlign:"center"},children:"Record 2"}),(0,a.jsx)(t.th,{style:{textAlign:"center"},children:"Record 3"}),(0,a.jsx)(t.th,{style:{textAlign:"center"},children:"Record 4"}),(0,a.jsx)(t.th,{style:{textAlign:"center"},children:"Record 5"})]})}),(0,a.jsxs)(t.tbody,{children:[(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.td,{children:"Training input ending at time 4"}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:"Used"}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:(0,a.jsx)(t.strong,{children:"Used"})}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:(0,a.jsx)(t.strong,{children:"Used"})}),(0,a.jsx)(t.td,{style:{textAlign:"center"}})]}),(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.td,{children:"Validation input ending at time 5"}),(0,a.jsx)(t.td,{style:{textAlign:"center"}}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:(0,a.jsx)(t.strong,{children:"Used"})}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:(0,a.jsx)(t.strong,{children:"Used"})}),(0,a.jsx)(t.td,{style:{textAlign:"center"},children:"Used"})]})]})]}),"\n",(0,a.jsxs)(t.p,{children:["Two of the three validation inputs are the very same records used in training. Even windows with disjoint records may share a run's sensor calibration or motion pattern. For a ",(0,a.jsx)(t.strong,{children:"new-run"})," evaluation, assign complete runs to splits first and form windows inside each split. In the inspector, switch from ",(0,a.jsx)(t.strong,{children:"Mixed rows"})," to ",(0,a.jsx)(t.strong,{children:"Hold out trajectories"})," and follow the highlighted run."]}),"\n",(0,a.jsxs)(t.p,{children:["A ",(0,a.jsx)(t.strong,{children:"future-time"})," evaluation asks a different question. A forecast may use earlier measurements that would be available at its forecast origin. Training targets must precede the validation period, and preprocessing statistics must come from training data. The split should reproduce the information available when a real forecast is made."]}),"\n",(0,a.jsx)(v,{}),"\n",(0,a.jsx)(j,{number:"03",label:"UNDERFITTING, OVERFITTING & CAPACITY"}),"\n",(0,a.jsx)(t.h2,{id:"model-capacity--underfitting-and-overfitting",children:"Model capacity \xb7 underfitting and overfitting"}),"\n",(0,a.jsx)(h,{children:"Capacity measures the complexity of representable functions, not just parameter count. Rule out optimization failures on a tiny batch before changing capacity."}),"\n",(0,a.jsxs)(t.p,{children:["At fixed input ",(0,a.jsx)(t.code,{children:"x"}),", write the test outcome as ",(0,a.jsx)(t.code,{children:"y = f(x) + \u03B5"}),", with ",(0,a.jsx)(t.code,{children:"f(x) = E[y | x]"}),". The predictor varies over training samples or training randomness. The fresh test noise is independent of that randomness conditional on ",(0,a.jsx)(t.code,{children:"x"}),"; its conditional variance is ",(0,a.jsx)(t.code,{children:"\u03C3\xb2\u03B5"})," in the identity below."]}),"\n",(0,a.jsx)(c,{tex:"\\mathbb{E}\\big[(y - \\hat{f}(x))^2\\big] = \\underbrace{\\big(\\mathbb{E}[\\hat{f}(x)] - f(x)\\big)^2}_{\\text{Bias}^2} + \\underbrace{\\operatorname{Var}(\\hat{f}(x))}_{\\text{Variance}} + \\sigma_\\varepsilon^2"}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(t.p,{children:["The bias\u2013variance decomposition above holds for fixed ",(0,a.jsx)("code",{children:"x"}),", squared error, and\nzero-mean independent noise; it does not imply that deep network error always follows a U-curve\nwith parameter count."]})}),"\n",(0,a.jsx)(n,{}),"\n",(0,a.jsx)(j,{number:"04",label:"REGULARIZATION"}),"\n",(0,a.jsx)(t.h2,{id:"regularization--l1l2-shrinkage--dropout",children:"Regularization \xb7 L1/L2 shrinkage & Dropout"}),"\n",(0,a.jsx)(h,{children:"L1 encourages sparsity via soft thresholding; L2 smoothly shrinks large weights; inverted Dropout scales retained activations by 1/(1\u2212p) during training."}),"\n",(0,a.jsx)(p,{}),"\n",(0,a.jsx)("div",{children:(0,a.jsxs)(t.p,{children:["In inverted dropout, activations are masked independently with probability ",(0,a.jsx)("code",{children:"p"})," and\nscaled by ",(0,a.jsx)("code",{children:"1/(1 \u2212 p)"})," during ",(0,a.jsx)("code",{children:"train()"}),", so ",(0,a.jsx)("code",{children:"eval()"})," uses the\nraw activations unchanged. Dropout does not guarantee better generalization, and excessive"," ","\n",(0,a.jsx)("code",{children:"p"})," causes underfitting."]})}),"\n",(0,a.jsx)(s,{}),"\n",(0,a.jsx)(j,{number:"05",label:"EARLY STOPPING"}),"\n",(0,a.jsx)(t.h2,{id:"early-stopping--select-checkpoint-on-validation",children:"Early stopping \xb7 select checkpoint on validation"}),"\n",(0,a.jsx)(h,{children:"Decreasing training loss does not guarantee decreasing validation loss; restore the best validation checkpoint rather than the final epoch."}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(t.p,{children:"Patience tolerates short-term validation fluctuations. Once patience triggers, stop training and\nrestore the best saved state\u2014remembering that validation sets also have statistical variance, so\nrepeated selection makes validation metrics optimistic."})}),"\n",(0,a.jsx)(l,{}),"\n",(0,a.jsx)(j,{number:"06",label:"LEAKAGE & DISTRIBUTION SHIFT"}),"\n",(0,a.jsx)(t.h2,{id:"data-leakage--distribution-shift",children:"Data leakage & distribution shift"}),"\n",(0,a.jsx)(h,{children:"Leakage contaminates training/evaluation with information unavailable at deployment; distribution shift changes the test-time input or dynamics distribution."}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(t.p,{children:"Near-zero validation error when a model sees future state features does not reflect real\nprediction quality. Fix leakage by removing leaked features, re-training, and rebuilding a split\nmatching the real collection pipeline."})}),"\n",(0,a.jsx)(u,{}),"\n",(0,a.jsx)(j,{number:"07",label:"SYSTEMATIC DEBUGGING"}),"\n",(0,a.jsx)(t.h2,{id:"model-debugging--controlled-fault-injection",children:"Model debugging \xb7 controlled fault injection"}),"\n",(0,a.jsx)(h,{children:"Data / Labels \u2192 Forward / Loss \u2192 Gradients \u2192 Update \u2192 Validation. Fit a tiny batch first, then evaluate generalization on full train and validation sets."}),"\n",(0,a.jsx)("div",{children:(0,a.jsx)(t.p,{children:"Tiny-batch overfit proves the training path works on those few samples, not that labels or data\nacross the dataset are bug-free. Change one factor at a time and log seeds, configs, and metrics."})}),"\n",(0,a.jsx)(m,{}),"\n",(0,a.jsx)(o,{headers:["Failure signature","Diagnostic meaning"],rows:[["Flat loss with non-zero gradients","Check optimizer.step() and whether parameters were passed to the optimizer."],["Zero gradients in first layer","Check accidental .detach() or torch.no_grad() in the forward path."],["Erratic / exploding step sizes","Check excessive learning rate or missing optimizer.zero_grad()."],["Training loss drops on wrong labels","Misaligned labels can still be memorized\u2014inspect raw (input, target) pairs."]]}),"\n",(0,a.jsxs)(x,{children:[(0,a.jsx)("h3",{children:"Complete PyTorch scripts \xb7 Fault Injection & Early Stopping"}),(0,a.jsx)(i,{title:"Python \xb7 fault_injection0204.py",code:`import math
import torch
from torch import nn

torch.set_default_dtype(torch.float64)
torch.set_num_threads(1)

def data(n, offset=0):
  i = torch.arange(offset + 1, offset + n + 1, dtype=torch.float64)
  x = torch.stack([1.7 * torch.sin(i * 1.71), torch.cos(i * 2.13)], dim=1)
  y = 0.65 * x[:, 0] + 0.5 * torch.sin(2 * x[:, 0]) + 0.35 * x[:, 1]
  return x, y[:, None]

def new_model():
  m = nn.Sequential(nn.Linear(2, 12), nn.Tanh(), nn.Linear(12, 1))
  with torch.no_grad():
      for j in range(12):
          for k in range(2):
              m[0].weight[j, k] = 0.45 * math.sin(1.37 * (k * 12 + j + 1))
          m[2].weight[0, j] = 0.3 * math.cos(1.91 * (j + 1))
      m[0].bias.zero_()
      m[2].bias.zero_()
  return m

def run(fault="clean", n=8, lr=0.08, epochs=120):
  X, Y = data(n)
  V, T = data(32, 100)
  model = new_model()
  opt = torch.optim.SGD(model.parameters(), lr=lr if fault != "lr" else 8 * lr)
  train_y = Y.roll(-1, 0) if fault == "labels" else Y
  hist = []
  for epoch in range(epochs + 1):
      model.eval()
      with torch.no_grad():
          tr = nn.functional.mse_loss(model(X), Y).item()
          va = nn.functional.mse_loss(model(V), T).item()
      hist.append((tr, va))
      if not math.isfinite(tr) or tr > 1e12 or epoch == epochs:
          break
      model.train()
      if fault != "accum":
          opt.zero_grad(set_to_none=True)
      a = model[1](model[0](X))
      if fault == "detach":
          a = a.detach()
      loss = nn.functional.mse_loss(model[2](a), train_y)
      loss.backward()
      if fault != "frozen":
          opt.step()
  return hist

for fault in ["clean", "frozen", "detach", "labels", "lr", "accum"]:
  h = run(fault)
  print(fault, len(h) - 1, h[0], h[-1])`}),(0,a.jsx)(i,{title:"Python \xb7 early_stopping.py",code:`# Standalone early-stopping pattern (call with your own model and loaders).
import copy
import torch

def fit(model, train_loader, val_loader, optimizer, criterion, epochs=200, patience=10):
  best = float("inf")
  state = None
  stale = 0
  for epoch in range(epochs):
      model.train()
      for x, y in train_loader:
          optimizer.zero_grad(set_to_none=True)
          loss = criterion(model(x), y)
          loss.backward()
          optimizer.step()
      model.eval()
      total = count = 0
      with torch.no_grad():
          for x, y in val_loader:
              total += criterion(model(x), y).item() * len(x)
              count += len(x)
      if not count:
          raise ValueError("Empty validation set")
      val = total / count
      if val < best:
          best = val
          state = copy.deepcopy(model.state_dict())
          stale = 0
      else:
          stale += 1
          if stale >= patience:
              break
  if state is None:
      raise RuntimeError("No valid checkpoint")
  model.load_state_dict(state)
  model.eval()
  return best`})]}),"\n",(0,a.jsx)(j,{number:"08",label:"REFERENCES"}),"\n",(0,a.jsx)(t.h2,{id:"references--authoritative-reading--chapter-continuity",children:"References \xb7 authoritative reading & chapter continuity"}),"\n",(0,a.jsx)(h,{children:"Mastery focus: explain train/val/test differences, identify leakage, underfitting, overfitting, and optimization faults, and design single-variable fixes."}),"\n",(0,a.jsx)(b,{lesson:"2-4-generalization-and-model-debugging",items:[{title:"Understanding Deep Learning (Ch. 8\u20139)",href:"https://udlbook.github.io/udlbook/"},{title:"D2L Generalization",href:"https://d2l.ai/chapter_linear-regression/generalization.html"},{title:"D2L Weight Decay",href:"https://d2l.ai/chapter_linear-regression/weight-decay.html"},{title:"D2L Dropout",href:"https://d2l.ai/chapter_multilayer-perceptrons/dropout.html"},{title:"Stanford CS231n Sanity Checks",href:"https://cs231n.github.io/neural-networks-3/"},{title:"PyTorch Dropout",href:"https://docs.pytorch.org/docs/stable/generated/torch.nn.Dropout.html"},{title:"PyTorch Saving & Loading Models",href:"https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html"},{title:"Next: 2.5 Probability & Statistical Learning",href:"/notes/ai/neural-networks-master/training/2-5-probability-and-statistical-learning"},{title:"AI and Machine Learning",href:"/notes/category/ai-and-machine-learning"}]})]})}function h(e={}){let{wrapper:t}={...(0,r.R)(),...e.components};return t?(0,a.jsx)(t,{...e,children:(0,a.jsx)(c,{...e})}):c(e)}function g(e,t){throw Error("Expected "+(t?"component":"object")+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}},28453(e,t,n){n.d(t,{R:()=>o,x:()=>s});var i=n(96540);let a={},r=i.createContext(a);function o(e){let t=i.useContext(r);return i.useMemo(function(){return"function"==typeof e?e(t):{...t,...e}},[t,e])}function s(e){let t;return t=e.disableParentContext?"function"==typeof e.components?e.components(a):e.components||a:o(e.components),i.createElement(r.Provider,{value:t},e.children)}}}]);