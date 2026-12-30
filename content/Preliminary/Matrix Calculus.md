---
title: Matrix Calculus
draft: false
tags:
  - calculus
---
> [!abstract] 언제 꺼내 쓰는가
> 벡터 $\theta$를 입력받아 숫자 하나를 내는 함수, 특히 loss를 $\theta$로 미분할 때.

# Statement

> [!info] Definition (Gradient)
> $f:\mathbb{R}^n\to\mathbb{R}$의 **gradient**는 각 성분에 대한 편미분을 모은 벡터이다.
>
> $$
> \nabla_\theta f=\begin{bmatrix}\dfrac{\partial f}{\partial\theta_1} & \cdots & \dfrac{\partial f}{\partial\theta_n}\end{bmatrix}^\top
> $$

자주 쓰는 식은 다음과 같다. $c$는 상수 벡터, $A$는 상수 행렬이다.

| $f(\theta)$ | $\nabla_\theta f$ | 변수가 하나일 때 |
| --- | --- | --- |
| $c^\top\theta$ | $c$ | $(c\theta)'=c$ |
| $\theta^\top A\theta$ | $(A+A^\top)\theta$ | $(a\theta^2)'=2a\theta$ |
| $\theta^\top A\theta$, $A$가 대칭 | $2A\theta$ | $(a\theta^2)'=2a\theta$ |

# Derivation

> [!example]- $\theta^\top A\theta$의 gradient
> 성분으로 쓰면 $\theta^\top A\theta=\sum_{i}\sum_{j}A_{ij}\theta_i\theta_j$이다. $\theta_k$는 $i=k$인 항과 $j=k$인 항에 나타나므로
>
> $$
> \frac{\partial}{\partial\theta_k}\sum_{i}\sum_{j}A_{ij}\theta_i\theta_j=\sum_{j}A_{kj}\theta_j+\sum_{i}A_{ik}\theta_i=(A\theta)_k+(A^\top\theta)_k
> $$

> [!example]- $\lVert y-X\theta\rVert^2$의 gradient
> 먼저 전개한다. $y^\top X\theta$는 숫자 하나이므로 전치한 $\theta^\top X^\top y$와 같다.
>
> $$
> \lVert y-X\theta\rVert^2=(y-X\theta)^\top(y-X\theta)=y^\top y-2(X^\top y)^\top\theta+\theta^\top X^\top X\theta
> $$
>
> $X^\top X$는 대칭이므로 위의 표를 항마다 적용하면
>
> $$
> \nabla_\theta\lVert y-X\theta\rVert^2=-2X^\top y+2X^\top X\theta=-2X^\top(y-X\theta)
> $$

# Caution

- 책에 따라 gradient를 행벡터로 쓰기도 한다. 이 블로그에서는 $\theta$와 모양이 같은 열벡터로 쓴다.
