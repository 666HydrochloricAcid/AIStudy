---
title: Maximum Likelihood Estimation
aliases:
  - MLE
tags:
  - probability
---
> [!abstract] 언제 꺼내 쓰는가
> 확률 모델 $p(x;\theta)$의 형태는 정했지만 $\theta$를 모를 때. 특히 "왜 이 loss를 쓰는가"를 설명할 때.

# Statement

> [!info] Definition (Maximum Likelihood Estimator)
> i.i.d. 데이터 $x^{(1)},\dots,x^{(N)}$과 확률 모델 $p(x;\theta)$에 대해, likelihood $\mathcal{L}(\theta)=\prod_{i=1}^{N}p(x^{(i)};\theta)$를 최대화하는 $\theta$를 **maximum likelihood estimator**라 한다.
>
> $$
> \hat{\theta}_{\text{MLE}}=\underset{\theta}{\arg\max}\prod_{i=1}^{N}p\left(x^{(i)};\theta\right)=\underset{\theta}{\arg\min}\left(-\sum_{i=1}^{N}\log p\left(x^{(i)};\theta\right)\right)
> $$

두 번째 등호는 $\log$가 strictly increasing이기 때문에 maximum point의 위치를 바꾸지 않기 때문에 성립한다. 우변의 괄호 안을 **negative log-likelihood**(NLL)라고 부른다. 곱이 합으로 바뀌므로 미분이 쉽고, 작은 확률을 여러 번 곱할 때 생기는 underflow도 피할 수 있다.

# Loss Table

Supervised learning에서는 $p(y\mid x;\theta)$에 같은 식을 적용한다. 분포를 고르면 loss가 정해진다.

| $y\mid x$의 분포 | NLL에서 나오는 loss |
| --- | --- |
| Gaussian, 분산 고정 | MSE |
| Laplace, scale 고정 | MAE |
| Bernoulli | Binary Cross-Entropy |
| Categorical | Cross-Entropy |

# Derivation

> [!example]- Gaussian이면 MSE가 되는 이유
> $y^{(i)}=\hat{y}^{(i)}+\epsilon^{(i)}$이고 $\epsilon^{(i)}\sim\mathcal{N}(0,\sigma^2)$가 i.i.d.라고 하자. 여기서 $\hat{y}^{(i)}=f(x^{(i)};\theta)$이다. 그러면
>
> $$
> -\sum_{i=1}^{N}\log p\left(y^{(i)}\mid x^{(i)};\theta\right)=\frac{1}{2\sigma^2}\sum_{i=1}^{N}\left(y^{(i)}-\hat{y}^{(i)}\right)^2+\frac{N}{2}\log\left(2\pi\sigma^2\right)
> $$
>
> $\sigma^2$가 상수이면 둘째 항과 앞의 계수는 최소점의 위치에 영향을 주지 않는다. 따라서 NLL을 최소화하는 $\theta$와 MSE를 최소화하는 $\theta$는 같다.

> [!example]- Bernoulli이면 BCE가 되는 이유
> $y^{(i)}\in\{0,1\}$이고 $P(y^{(i)}=1\mid x^{(i)})=\hat{y}^{(i)}$이면 $p(y^{(i)}\mid x^{(i)};\theta)=(\hat{y}^{(i)})^{y^{(i)}}(1-\hat{y}^{(i)})^{1-y^{(i)}}$이다. 따라서
>
> $$
> -\sum_{i=1}^{N}\log p\left(y^{(i)}\mid x^{(i)};\theta\right)=-\sum_{i=1}^{N}\left[y^{(i)}\log\hat{y}^{(i)}+\left(1-y^{(i)}\right)\log\left(1-\hat{y}^{(i)}\right)\right]
> $$

# Caution

- Likelihood는 $\theta$의 함수이지 $\theta$에 대한 확률분포가 아니다. $\theta$에 대해 적분해도 1이 된다는 보장이 없다.
- 데이터가 적으면 overfitting에 취약하다. 동전을 세 번 던져 모두 앞면이면 MLE는 앞면의 확률을 1로 추정한다.
