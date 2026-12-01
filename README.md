# NeuroLink BCI — Think It. See It.

A modern, dark-themed showcase website for the **NeuroLink Bio-Computer Interface (BCI)** research project, focused on translating human thoughts, ideas, and mental visualizations directly onto a computer screen using deep neural networks and deep learning.

## Features
- **Interactive Neural Particle Background**: Dynamic HTML5 canvas with synapse connections and cursor responsiveness.
- **Deep Learning Pipeline Overview**: Visualizes the 5-stage pipeline from EEG/fNIRS signal acquisition to latent diffusion visual reconstruction.
- **Live Neural Architecture Diagram**: Animated multi-layer network diagram (EEG Input → CNN Encoder → Latent Space → Transformer → Diffusion → Visual Output).
- **Research Progress Timeline**: Highlights current milestones, metrics, and upcoming R&D phases.
- **Responsive Design**: Works across desktop, tablet, and mobile viewports.

## Project Structure
```
bci-website/
├── index.html   # Main page markup
├── styles.css   # Dark futuristic neural styling & animations
├── script.js    # Canvas animations, counters, scroll reveal, and form UI
└── README.md    # Project overview & deployment info
```

## Local Preview
Open `index.html` directly in any web browser, or run a local static server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.
