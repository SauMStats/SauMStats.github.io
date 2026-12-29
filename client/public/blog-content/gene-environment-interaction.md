---
title: "Gene–Environment Interaction: When Genes and Environment Work Together"
slug: "gene-environment-interaction-basics"
publishedAt: "2026-12-29"
tags: [Statistical Genetics, G×E Interaction, Biostatistics]
excerpt: "What gene–environment (G×E) interaction means, why it matters for health, how it is modelled statistically, and what large studies have found."
featured: true
---

Two people can carry the same genetic variant and end up with very different health outcomes. One reason is that the effect of a gene can depend on the environment a person lives in: what they eat, whether they smoke, how much they sleep or exercise. This dependence is called **gene–environment interaction**, usually written **G×E**. My PhD work is on statistical methods for detecting it, and this post is a short introduction to the idea.

## Basic definitions

- **Genotype (G).** At a single genetic variant (a SNP), a person carries 0, 1 or 2 copies of a particular allele, often called the *risk* or *effect* allele.
- **Environment (E).** Any non-genetic exposure: smoking, physical activity, diet, sleep duration, air pollution, and so on. It can be binary (smoker / non-smoker) or continuous (pack-years of smoking).
- **Phenotype (Y).** The trait or outcome of interest, for example body mass index (BMI), blood glucose (HbA1c), cholesterol levels or disease status.
- **G×E interaction.** The effect of the genotype on the phenotype *changes with the level of the environment*, or equivalently, the effect of the environment differs between genotypes.

Without interaction, genes and environment simply add up. With interaction, the whole is different from the sum of the parts.

![Illustration of gene–environment interaction](/assets/Blog_imgs/gxe-interaction.svg "Figure 1: (A) Without G×E, the lines for the three genotypes are parallel: the genetic effect is the same with and without exposure. (B) With G×E, the lines diverge: the same variant has a larger effect in exposed individuals.")

## Why it matters

**It explains part of the variation between people.** Many complex traits are influenced by both genes and lifestyle. If we study only average genetic effects, we may miss variants whose effect appears mainly under a particular exposure.

**It identifies who benefits most from a change in environment.** If a risk allele has a smaller effect in physically active people, that is direct evidence that lifestyle can modify genetic risk.

**Genetic risk is not destiny.** The clearest example is **phenylketonuria (PKU)**. Variants in the *PAH* gene prevent the body from breaking down the amino acid phenylalanine. On a normal diet, this leads to severe intellectual disability; on a low-phenylalanine diet started early in life, affected children develop largely normally. The genetic effect depends almost entirely on the dietary environment, which is why newborns are screened for PKU.

## How it can affect us: examples from the literature

**Obesity, *FTO* and physical activity.** Variants in the *FTO* gene are among the best-replicated genetic associations with obesity. A meta-analysis of about 218,000 adults by Kilpeläinen et al. (2011) found that the per-allele odds of obesity were 1.22 in physically active adults and 1.30 in inactive adults: physical activity attenuated the genetic effect by roughly 27%.

**Bladder cancer, *NAT2* and smoking.** *NAT2* encodes an enzyme that detoxifies chemicals found in tobacco smoke. People with the "slow acetylator" genotype clear these chemicals more slowly. Garcia-Closas et al. (2005) found that slow acetylation was associated with higher bladder cancer risk, and that the association was stronger among smokers.

**A cautionary tale: *5-HTTLPR*, stress and depression.** Caspi et al. (2003) reported that a variant in the serotonin transporter gene increased the risk of depression only in people who had experienced stressful life events. The finding was very influential, but later meta-analyses (Risch et al., 2009; Culverhouse et al., 2018) did not find support for it. The lesson is that G×E findings need large samples, careful methods and replication.

## The statistical model

The most common way to study G×E for a quantitative trait is a linear regression with a product term:

$$
Y = \beta_0 + \beta_G\, G + \beta_E\, E + \beta_{GE}\, (G \times E) + \boldsymbol{\gamma}^{T}\mathbf{C} + \varepsilon,
$$

where $\mathbf{C}$ is a vector of covariates (age, sex, genetic principal components) and $\varepsilon$ is random error with mean zero and variance $\sigma^2$.

The key quantity is the **genetic effect at a given level of the environment**:

$$
\frac{\partial\, \mathbb{E}[Y \mid G, E, \mathbf{C}]}{\partial G} = \beta_G + \beta_{GE}\, E.
$$

If $\beta_{GE} = 0$, the genetic effect is the same for everyone (Figure 1A). If $\beta_{GE} \neq 0$, it changes with $E$ (Figure 1B).

### Testing for interaction

The standard **G×E test** examines

$$
H_0: \beta_{GE} = 0 \quad \text{versus} \quad H_1: \beta_{GE} \neq 0,
$$

usually with a Wald statistic $T = \hat\beta_{GE}^{\,2} / \widehat{\mathrm{Var}}(\hat\beta_{GE})$, which follows a $\chi^2_1$ distribution under $H_0$.

A useful alternative is the **joint test** of the main genetic effect and the interaction (Kraft et al., 2007):

$$
H_0: \beta_G = \beta_{GE} = 0,
$$

a 2-degree-of-freedom test that asks whether the variant matters *at all*, in any environment. It can find variants that a standard GWAS misses because their effect is concentrated in one exposure group.

### Why G×E is hard to detect

1. **Sample size.** As a rule of thumb, detecting an interaction requires at least four times the sample size needed to detect a main effect of the same magnitude (Smith & Day, 1984). This is why biobanks with hundreds of thousands of participants, such as the UK Biobank, are essential.
2. **Measurement of the environment.** Exposures such as diet or physical activity are often self-reported and measured with error, which weakens the signal.
3. **Scale.** Whether an interaction is present can depend on the scale of the model. Effects that are additive on the risk scale may be multiplicative on the odds scale, and vice versa (VanderWeele & Knol, 2014).
4. **Unknown genetic model.** The usual test codes the genotype additively, $G \in \{0, 1, 2\}$. If the true effect is dominant, $G_D = \mathbf{1}\{G \geq 1\}$, or recessive, $G_R = \mathbf{1}\{G = 2\}$, the additive test can lose power.

## Two directions from my own work

**Several phenotypes at once.** Related traits, such as different blood lipids, are correlated and often share genetic and environmental influences. In Mishra & Majumdar (2025), we developed a framework for jointly testing main genetic and G×E effects across multiple correlated phenotypes. Applied to UK Biobank lipid traits with sleep-related exposures, it identified loci not detected by single-phenotype or marginal tests. The method is available in the R package [MvGGE](https://github.com/SauMStats/MvGGE).

**Not knowing the genetic model.** GETAP tests G×E under the additive, dominant and recessive codings and combines the three p-values $p_A, p_D, p_R$ with the Cauchy combination test (Liu & Xie, 2020):

$$
T_{\text{CCT}} = \sum_{k \in \{A, D, R\}} w_k \tan\!\big\{(0.5 - p_k)\,\pi\big\}, \qquad p_{\text{CCT}} = \frac{1}{2} - \frac{\arctan\!\left(T_{\text{CCT}}\right)}{\pi},
$$

with non-negative weights $w_k$ summing to one. The combined p-value stays valid even though the three tests are strongly correlated. In UK Biobank, GETAP identified 82 independent G×E loci for HbA1c with cumulative smoking exposure at 5% FDR, compared with 24 loci for the standard additive-model test (Mishra et al., 2026).

## A related idea: variance QTLs

If a variant interacts with an environment that varies between people, the variance of the phenotype will differ between genotypes. Assuming $E$ is independent of $G$ and ignoring covariates,

$$
\mathrm{Var}(Y \mid G = g) = (\beta_E + \beta_{GE}\, g)^2\, \mathrm{Var}(E) + \sigma^2,
$$

which depends on $g$ whenever $\beta_{GE} \neq 0$. Variants associated with the *variance* of a trait are called **variance QTLs (vQTLs)**. Searching for them can point to G×E even when the relevant environment has not been measured (Paré et al., 2010; Wang et al., 2019).

## Summary

- G×E interaction means the effect of a gene depends on the environment, or the effect of the environment depends on the genotype.
- It matters because it shows how lifestyle and exposures can modify genetic risk, as in PKU and the *FTO*–physical activity example.
- Statistically, it is the coefficient $\beta_{GE}$ of a product term, and detecting it requires large samples, good exposure measurement and methods that are robust to the genetic model.

## References

1. Caspi, A., et al. (2003). Influence of life stress on depression: moderation by a polymorphism in the 5-HTT gene. *Science*, 301(5631), 386–389.
2. Culverhouse, R. C., et al. (2018). Collaborative meta-analysis finds no evidence of a strong interaction between stress and 5-HTTLPR genotype contributing to the development of depression. *Molecular Psychiatry*, 23, 133–142.
3. Garcia-Closas, M., et al. (2005). NAT2 slow acetylation, GSTM1 null genotype, and risk of bladder cancer: results from the Spanish Bladder Cancer Study and meta-analyses. *The Lancet*, 366(9486), 649–659.
4. Kilpeläinen, T. O., et al. (2011). Physical activity attenuates the influence of FTO variants on obesity risk: a meta-analysis of 218,166 adults and 19,268 children. *PLoS Medicine*, 8(11), e1001116.
5. Kraft, P., Yen, Y.-C., Stram, D. O., Morrison, J., & Gauderman, W. J. (2007). Exploiting gene-environment interaction to detect genetic associations. *Human Heredity*, 63(2), 111–119.
6. Liu, Y., & Xie, J. (2020). Cauchy combination test: a powerful test with analytic p-value calculation under arbitrary dependency structures. *Journal of the American Statistical Association*, 115(529), 393–402.
7. Mishra, S., & Majumdar, A. (2025). A multi-phenotype approach to joint testing of main genetic and gene–environment interaction effects. *Statistics in Medicine*, 44(20–22), e70253. [doi:10.1002/sim.70253](https://doi.org/10.1002/sim.70253)
8. Mishra, S., Patra, R. R., Reddy, A. S., Mandal, A., & Majumdar, A. (2026). Testing for gene–environment (G×E) interaction using p-value aggregation identifies many G×E loci. *bioRxiv*. [doi:10.64898/2026.02.24.707798](https://doi.org/10.64898/2026.02.24.707798)
9. Paré, G., Cook, N. R., Ridker, P. M., & Chasman, D. I. (2010). On the use of variance per genotype as a tool to identify quantitative trait interaction effects: a report from the Women's Genome Health Study. *PLoS Genetics*, 6(6), e1000981.
10. Risch, N., et al. (2009). Interaction between the serotonin transporter gene (5-HTTLPR), stressful life events, and risk of depression: a meta-analysis. *JAMA*, 301(23), 2462–2471.
11. Smith, P. G., & Day, N. E. (1984). The design of case-control studies: the influence of confounding and interaction effects. *International Journal of Epidemiology*, 13(3), 356–365.
12. VanderWeele, T. J., & Knol, M. J. (2014). A tutorial on interaction. *Epidemiologic Methods*, 3(1), 33–72.
13. Wang, H., et al. (2019). Genotype-by-environment interactions inferred from genetic effects on phenotypic variability in the UK Biobank. *Science Advances*, 5(8), eaaw3538.
