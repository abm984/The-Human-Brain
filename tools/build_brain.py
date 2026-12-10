"""Builds data/brain.json (real MRI-derived brain meshes) for the web app.

Sources (all open data, fetched through nilearn):
  * fsaverage5 pial + inflated cortical surfaces (FreeSurfer)
  * Destrieux surface parcellation (cortical regions)
  * Harvard-Oxford subcortical atlas (thalamus, basal ganglia, hippocampus, amygdala, brainstem)
  * AAL3 atlas (cerebellum)

Usage:  python build_brain.py  <output.json>
"""
import json, sys
import numpy as np
from nilearn import datasets, surface
from scipy import ndimage
from skimage import measure

OUT = sys.argv[1] if len(sys.argv) > 1 else "../data/brain.json"

# ---- cortical region groups (Destrieux label indices) ---------------------------------
CORTEX = {
 "early_visual": [45, 11, 22, 43, 62],
 "lateral_occipital": [19, 20, 2, 58, 60],
 "opa": [59],
 "fusiform": [21, 61],
 "parahippocampal": [23, 51, 52],
 "retrosplenial": [9, 10, 66],
 "precuneus": [30, 72],
 "ips": [27, 57],
 "tpj": [25, 26, 56],
 "auditory": [33, 75, 36, 35],
 "stg_sts": [34, 74],
 "mtg_itg": [38, 37, 73],
 "temporal_pole": [44],
 "broca": [12, 14],
 "motor": [29, 46, 3, 4, 69, 70],
 "somatosensory": [28, 68],
 "dlpfc": [15, 54, 53, 55],      # + lateral part of G_front_sup (label 16)
 "frontal_pole": [1, 5],
 "mpfc": [32],                    # + medial part of G_front_sup (label 16)
 "ofc": [24, 13, 63, 64, 65, 71, 31],
 "acc": [6, 7, 8],
 "insula": [17, 18, 48, 49, 50],
}
SUB_HO = {  # Harvard-Oxford sub-maxprob label name -> (region id, side)
 "Left Thalamus": ("thalamus", "L"), "Right Thalamus": ("thalamus", "R"),
 "Left Caudate": ("caudate", "L"), "Right Caudate": ("caudate", "R"),
 "Left Putamen": ("putamen", "L"), "Right Putamen": ("putamen", "R"),
 "Left Pallidum": ("pallidum", "L"), "Right Pallidum": ("pallidum", "R"),
 "Left Hippocampus": ("hippocampus", "L"), "Right Hippocampus": ("hippocampus", "R"),
 "Left Amygdala": ("amygdala", "L"), "Right Amygdala": ("amygdala", "R"),
 "Left Accumbens": ("accumbens", "L"), "Right Accumbens": ("accumbens", "R"),
 "Brain-Stem": ("brainstem", "M"),
}
REGION_IDS = list(CORTEX) + ["thalamus", "caudate", "putamen", "pallidum", "hippocampus",
                             "amygdala", "accumbens", "brainstem", "cerebellum"]
RID = {r: i + 1 for i, r in enumerate(REGION_IDS)}   # 0 = no region

def q(a):  # quantise to 0.1 mm integers
    return np.round(np.asarray(a) * 10).astype(int).ravel().tolist()

fs = datasets.load_fsaverage("fsaverage5")
des = datasets.fetch_atlas_surf_destrieux(verbose=0)
cortex = {}
all_pial = []
for side, key in (("left", "map_left"), ("right", "map_right")):
    pial = surface.load_surf_mesh(fs["pial"].parts[side])
    infl = surface.load_surf_mesh(fs["inflated"].parts[side])
    lab = np.asarray(des[key])
    P, I = np.array(pial.coordinates, float), np.array(infl.coordinates, float)
    I = I - I.mean(0) + P.mean(0)          # centre inflated surface on the pial one
    reg = np.zeros(len(P), int)
    for rid, labels in CORTEX.items():
        reg[np.isin(lab, labels)] = RID[rid]
    # split superior frontal gyrus into medial (mPFC) vs lateral (dlPFC)
    sfg = lab == 16
    medial = sfg & (np.abs(P[:, 0]) < 14)
    reg[sfg] = RID["dlpfc"]; reg[medial] = RID["mpfc"]
    cortex[side] = dict(pial=q(P), inflated=q(I), faces=np.asarray(pial.faces).ravel().tolist(),
                        region=reg.tolist())
    all_pial.append(P)
all_pial = np.vstack(all_pial)
print("pial bbox", all_pial.min(0).round(1), all_pial.max(0).round(1))

def mesh_from_mask(mask, affine, sigma=0.8, step=1):
    m = ndimage.gaussian_filter(mask.astype(float), sigma)
    v, f, _, _ = measure.marching_cubes(m, 0.5, step_size=step)
    v = v @ affine[:3, :3].T + affine[:3, 3]
    return v, f

subs = []
ho = datasets.fetch_atlas_harvard_oxford("sub-maxprob-thr25-1mm", verbose=0)
img = ho["maps"]; data = np.asarray(img.dataobj); aff = img.affine
for i, name in enumerate(ho["labels"]):
    if name in SUB_HO:
        rid, side = SUB_HO[name]
        v, f = mesh_from_mask(data == i, aff, sigma=1.0, step=2 if rid != "brainstem" else 2)
        subs.append(dict(id=rid, side=side, v=q(v), f=f.ravel().tolist(), r=RID[rid]))
        print(name, len(v), len(f))

aal = datasets.fetch_atlas_aal(verbose=0)
import nibabel as nib
aimg = nib.load(aal["maps"]); adata = np.asarray(aimg.dataobj); aaff = aimg.affine
idx = [int(k) for k, l in zip(aal["indices"], aal["labels"]) if "Cerebe" in l or "Vermis" in l]
print("cerebellar labels", len(idx))
mask = np.isin(adata, idx)
v, f = mesh_from_mask(mask, aaff, sigma=1.0, step=1)
subs.append(dict(id="cerebellum", side="M", v=q(v), f=f.ravel().tolist(), r=RID["cerebellum"]))
print("cerebellum", len(v), len(f))

# alignment check: centroid of cortex mask (volume atlas) vs pial surface
ctx = data == ho["labels"].index("Left Cerebral Cortex")
c = np.argwhere(ctx).mean(0); c = aff[:3, :3] @ c + aff[:3, 3]
print("HO left-cortex centroid", c.round(1), " pial-left centroid", cortex and np.array(all_pial[:10242].mean(0)).round(1))

json.dump(dict(regions=REGION_IDS, cortex=cortex, sub=subs), open(OUT, "w"), separators=(",", ":"))
import os; print("wrote", OUT, round(os.path.getsize(OUT) / 1e6, 2), "MB")
