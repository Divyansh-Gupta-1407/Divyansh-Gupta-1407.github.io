export interface Paper {
  title: string;
  /** Must match the publication record. */
  status: string;
  authors: string;
  finding: string;
  link?: { label: string; href: string };
}

export const papers: Paper[] = [
  {
    title:
      "Unsupervised Anatomical Feature Learning via Diffusion Models: Enhanced Medical Image Segmentation With Denoising Diffusion Probabilistic Models",
    status: "Published in IEEE Access, volume\u00a014, 2026",
    authors: "Akshat G, Divyansh Gupta, Shaleen Bhatnagar, Shilpa Ankalaki, Tusar Kanti Mishra",
    finding:
      "Pretraining on 21 unlabelled CT scans raised the mean Dice score for liver segmentation from 0.75 to 0.93.",
    link: { label: "Read the paper", href: "https://doi.org/10.1109/ACCESS.2026.3758689" },
  },
  {
    title:
      "Automated Nucleus Segmentation in Histology Images: An Attention U-Net Approach with Comprehensive Preprocessing and Inference Pipelines",
    status: "Accepted at Digital Health (SAGE), 2026",
    authors: "Akshat G, Divyansh Gupta, Tusar Kanti Mishra",
    finding: "Stitching overlapping patches gave an IoU of 0.8745 on unseen full-resolution images.",
    link: { label: "Read on arXiv", href: "https://arxiv.org/abs/2610.31902" },
  },
  {
    title: "Benchmarking U-Net Variants for Lung Segmentation in Chest X-Rays",
    status: "Presented at CVIP 2025, IIT Ropar. Publication pending",
    authors: "Akshat G, Divyansh Gupta, Rashmi R",
    finding: "Of four architectures trained on two combined public datasets, U-Net++ scored highest.",
  },
];
