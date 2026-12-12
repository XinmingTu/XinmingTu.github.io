<!-- This is the post as Markdown for AI agents: the same text, every figure's caption and the numbers each figure is drawn from. The page: https://phylo.bio/research/llm-protein-structure -->

# LLMs can learn PDB files and 3D geometry

*Given protein structures as plain-text PDB files, with no tools, the latest Claude models predict the next residue's coordinates, and their answers rotate with the protein.*

Xinming Tu (Phylo) and Xi Fu (Columbia University) · December 2026

## Glossary

- **Of the models we tested**: Claude Fable 5.2, Opus 5.5, 5, 4.8 and 4.7 (Anthropic); GPT-6.2 Sol and Astra, and GPT-6.3 Astra, added after publication (OpenAI); Gemini 4 Carbon and Neon (Google); Muse Spark 1.3 (Meta); and five open-weight models, DeepSeek V4.1 Flash, Qwen 3.8, Kimi K3.1 Pro, MiniMax M3 and Nemotron 3 Ultra (GLM 5.3, which we stopped partway, is in the appendix).
- **released after their training**: After the model's training cutoff, the date of the newest data it learned from: a structure released later cannot be in its training text.
- **plain table**: Our own layout of the same coordinates: one row per residue with its number, amino acid and the x, y, z of its backbone atoms, and no atom labels.
- **residue**: One amino acid in a protein chain. A protein is a chain of residues.
- **backbone**: The repeating chain of atoms (N, C-alpha, C) that runs through every protein; each amino acid's side chain hangs off it.
- **ψ (psi)**: The twist about the bond between a residue's C-alpha and C atoms. With the residue's own atoms, it fixes where the next residue's N atom goes.
- **fragment baseline**: For the last three residues before the cut, find the five most similar stretches of backbone angles in 300 X-ray structures released 2018 to 2021, none related to the test proteins, and copy what comes next.
- **mmCIF**: The PDB's main archive format today: the same atoms and coordinates, in a table whose columns are named once at the top. The older PDB format is still widely used.
- **as filed**: With the coordinates exactly as the authors deposited them in the PDB.
- **serial numbers and B-factors**: Two columns with no geometry: a running atom number, and the B-factor, how smeared out each atom's position is from thermal motion and disorder.
- **helices, strands and turns**: Secondary structure: the common local shapes of a chain. Helices are coils, strands are extended stretches that pair up into sheets, turns are the bends between them.
- **ideal helix**: A perfectly regular helix built from textbook geometry: what a model gets with no knowledge of the fold.
- **reasoning effort**: A setting of the model provider's API (low, medium or high) for how much the model may think before it answers.
- **C-alphas**: The central carbon atom of each amino acid, where its side chain attaches. There is one per residue, so the C-alphas trace the chain.
- **8 Å**: Ångström: 0.1 nanometre. A bond between two carbon atoms is about 1.5 Å long.
- **AlphaFold-Multimer**: The version of AlphaFold that predicts complexes of several chains.
- **co-evolution**: Residues that touch tend to mutate together over evolution; such paired changes across many related sequences are a main source of contact information for AlphaFold.
- **DockQ ≥ 0.23**: DockQ scores how close a placed chain is to the true complex, from 0 to 1, combining the shared contacts and how far the chain is off. 0.23 and above counts as acceptable.
- **SVG**: A text format for vector graphics, in which shapes are grouped and a whole group can be moved at once.
- **frame**: A local coordinate system: a center and three directions. Each part is written relative to its parent, so moving the parent moves everything inside it.
- **tokens**: The units of text a model reads and writes, each a word or part of a word.

Summary

We gave frontier models partial protein structures as plain-text PDB files, with no tools, and asked them to predict the next residue's coordinates.

- **Two models predict the next residue's coordinates.** Of the models we tested, only Claude Fable 5.2 and Opus 5.5 do it clearly better than copying the most similar pieces of known structures, even for proteins released after their training. Given the same coordinates as a plain table, they lose that edge.
- **What they learned is geometry, not text.** Rotate and shift the coordinates of the partial structure, and the predicted residue rotates and shifts with them, though the model is never told the rotation or shift: its answers are approximately SE(3)-equivariant. Other models do this less well, the open-weight ones least.
- **What they learned is local.** They cannot yet fold a protein, or fit two chains together without clues, unless they have seen it or a relative (we believe models will learn this; why, in the Discussion).
- **Thinking is not intrinsic understanding.** Today the two even interfere: when Fable thinks, its next residue gets much worse, while a model that did not know the answer is helped (we believe future models will combine the two).
- **Other models work out 3D geometry too, but often don't write PDB.** Putting one chain of a complex back in place, GPT models do far better giving only the rotation and shift than rewriting the chain.

In [an earlier post](https://xinmingtu.cn/blog/2026/claude-opus-5-5-protein-sequences/) we found that the latest Claude models learned protein sequences in pretraining. Here we go one step further along the line below. The Protein Data Bank (PDB) holds more than 200,000 structures, all public, as text: one line per atom, three coordinates each. We asked frontier models to read and write them.

**Figure: One protein, written four ways**

One protein, ubiquitin (PDB 1UBQ), written four ways. Each step to the right is more detailed and closer to the real world: the atoms of a PDB file are fitted into a density map like this one (here simulated from the atoms). Language models learned names long ago, and the latest Claude models learned sequences. This post tests the next step, the PDB file; the density map, faded, we do not test.

A model can answer from its intrinsic understanding, the principles it learned in training, used at once like intuition; it can think first; or it can call a tool. Given a tool, a model could simply run a structure predictor, so we give it none. We first test what the models learned, then what thinking changes (why the three differ, in the Discussion).

## Two models predict the next residue

We give a model the start of a protein backbone as a PDB file and ask it to write the next residue's coordinates. We score them by one angle, ψ (psi), computed from those coordinates: it sets where the next residue goes, and stays the same however the protein is rotated or shifted (SE(3)-invariant). Every structure is rotated and shifted at random first, so its coordinates appear nowhere on the web. The **fragment baseline** copies what the most similar short stretches of known proteins do next (the task in detail).

**Figure: The task: write the next residue** (`task_next`)

Human ASPRV1 (PDB 27JK), released after every model's cutoff, rotated at random; one of three random cuts.

Data:

```json
{"kind":"next","ask":"Continue the structure: write the next amino acid.","steps":[{"label":"Given","sub":"amino acids 1 to 115 as a PDB file; the last stops before its O"},{"label":"Fable 5.2 writes","sub":"amino acid 116, and the O it was missing"},{"label":"Scored","sub":"ψ, from the coordinates it wrote: where the next amino acid goes"}],"psi":{"true":122.9,"fable":126.1,"knn":143.8},"err":"3°","knnErr":"21°","model":"Fable 5.2"}
```

Two models clearly beat the fragment baseline. Claude Fable 5.2 has a median ψ error of 3.8° and Opus 5.5 of 5.7°, against 9.3°; on proteins released after their training, 4.4° and 5.9° against 12.1° (their sequences, and AlphaFold's predictions for many of them, were public; their measured coordinates were not). They write the answer without thinking first. No other model we tested clearly beats the baseline. The gap is largest where the next angle is hardest to guess: outside helices, the baseline errs by 15° to 19° and Fable by 5° to 6° (by local structure, in the appendix).

**Figure: Only Fable 5.2 and Opus 5.5 clearly beat the fragment baseline · Error in the next residue's ψ angle, lower is better** (`psi_pdb`)

Every structure rotated and shifted at random. Median error over all cuts, with a 95% interval over proteins. Panels: all 90 proteins, and the 41 released after every model's training (GPT-6.3 Astra's cutoff is not published). Dashed: the fragment baseline, copying the most similar stretches of known proteins. Faded: not clearly better than that baseline (the interval reaches it). Arrows: beyond 30°, value given. Blue-gray: open-weight models.

Data:

```json
{"cols":[{"title":"All 90 proteins","base":[9.3,7.6,12.5]},{"title":"41 new proteins","base":[12.1,7.8,17.5]}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[[3.8,3.3,4.6],[4.4,3.3,5.9]],"bold":true},{"label":"Opus 5.5","color":"opus55","vals":[[5.7,4.6,6.8],[5.9,4.6,7.5]],"bold":true},{"label":"GPT-6.3 Astra","color":"astra63","vals":[[7.6,6.4,9.6],[7.8,6.1,12.1]]},{"label":"Opus 5","color":"opus5","vals":[[10.5,8.9,12.7],[10.3,7.5,14.3]]},{"label":"GPT-6.2 Astra","color":"astra","vals":[[11.8,8.1,14.1],[11.8,6.8,14.5]]},{"label":"Gemini 4 Carbon","color":"carbon","vals":[[11.9,9.6,14.0],[12.8,10.1,16.6]]},{"label":"Opus 4.7","color":"opus47","vals":[[13.3,11.3,15.5],[12.5,9.9,17.2]]},{"label":"Opus 4.8","color":"opus48","vals":[[14.0,10.6,17.1],[12.6,8.6,15.8]]},{"label":"DeepSeek V4.1 Flash","color":"kimi","vals":[[15.7,12.6,19.9],[18.1,13.0,22.3]]},{"label":"Qwen 3.8","color":"kimi","vals":[[16.8,13.3,21.1],[17.0,12.6,22.1]]},{"label":"GPT-6.2 Sol","color":"gpt","vals":[[20.3,17.6,23.7],[21.1,14.4,30.6]]},{"label":"Gemini 4 Neon","color":"neon","vals":[[28.2,24.7,33.2],[27.9,24.7,33.3]]},{"label":"MiniMax M3","color":"kimi","vals":[[37.1,29.4,48.7],[37.3,28.2,55.4]]},{"label":"Nemotron 3 Ultra","color":"kimi","vals":[[71.3,58.0,86.3],[65.5,44.7,90.8]]},{"label":"Muse Spark 1.3","color":"muse","vals":[[74.4,63.6,85.6],[77.0,64.0,99.5]]},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[84.7,74.8,91.9],[84.7,71.6,97.8]]}],"left":150,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

**Update, December 12, 2026.** GPT-6.3 Astra, released the day before, comes closest of the other models: 7.6° on all proteins and 7.8° on the new ones, against 11.8° for GPT-6.2 Astra, though its interval still reaches the baseline (its training cutoff is not published, so the new proteins may not all be new to it). Its answers rotate with the protein about as well as GPT-6.2 Astra's, and given four contacts it puts chain B back as GPT-6.2 Astra does: 45% when it must rewrite the chain in PDB, 82% when it gives only the rotation and shift.

The open-weight models split in two. DeepSeek V4.1 Flash and Qwen 3.8 err by about 16°, close to Opus 4.8 (14°); continuing the file as plain text, without our instruction, they reach about 12° (appendix). Kimi K3.1 Pro and Nemotron 3 Ultra write a sound bond, 1.33 Å long, but point it in a nearly random direction (85° and 71°; a random direction gives 90°). MiniMax M3 falls between, at 37°.

Write the same coordinates as a plain table instead, one row per residue rather than one labeled line per atom (the three layouts), and both lose their edge over the baseline: Fable 12.2° and Opus 5.5 71.8°; with the O atoms added back, so the table holds every atom of the PDB file, 11.1° and 20.0°. mmCIF, the PDB's other format, works almost as well as PDB (all models, in the appendix). The table holds the same coordinates (to 0.01 Å) in a different layout; these models do far better on the PDB's own files, which points to having learned them, most likely in pretraining.

**Figure: The same coordinates beat the baseline as PDB files, not as a table** (`formats_small`)

Next-residue ψ error, every structure rotated at random, on the 71 proteins sent in all four layouts; median with a 95% interval over proteins. The table has one row per residue with the N, CA and C coordinates, rounded to 0.01 Å (which moves backbone angles by about 0.2°); with O atoms it holds exactly the atoms of the PDB file. Dashed: copying the most similar stretches of known proteins; faded: not clearly better than that. Arrow: beyond 30°, value given.

Data:

```json
{"n":71,"base":[9.4,7.3,12.7],"models":[["Fable 5.2","fable"],["Opus 5.5","opus55"]],"groups":[{"title":"As the PDB writes them","rows":[{"label":"PDB file","v":[[3.8,3.3,4.8],[6.1,4.8,7.3]]},{"label":"mmCIF file","v":[[5.2,4.3,6.0],[6.2,4.7,7.1]]}]},{"title":"Same numbers, as a plain table","rows":[{"label":"table","v":[[12.2,10.0,16.4],[71.8,60.9,87.5]]},{"label":"table, with O atoms","v":[[11.1,8.5,13.3],[20.0,15.7,24.3]]}]}]}
```

## What they learned is geometry, not text

PDB files are plain text, and all public: could a model simply recite them? That is why every structure above was rotated and shifted. And the original files, which could have been memorized, do no better: on the 49 proteins released before the models' training, Fable's error is 3.7° as filed and 3.6° rotated. The two files below share no coordinates, and Fable places the next residue correctly in both, rotated with the protein. In the language of structure models, its answers are approximately SE(3)-equivariant: rotate and shift the input, and the output rotates and shifts with it. Many structure models build this symmetry into their architecture; Fable picked it up from the data.

**Figure: Rotated at random, the answer rotates with the protein** (`rotation-fig`)

Human ASPRV1 (PDB 27JK), released after every model's cutoff, cut after residue 115. The errors shown are for this case; over all 71 proteins sent both ways, new ones included, the median is 3.8° either way.

Data:

```json
{"pdb":"27JK","k":115,"frames":{"orig":{"context_tail":["ATOM    457  N   THR A 115      -5.072  -2.793  14.489  1.00 31.93           N","ATOM    458  CA  THR A 115      -4.900  -1.888  13.359  1.00 32.67           C","ATOM    459  C   THR A 115      -4.270  -2.660  12.201  1.00 34.48           C"],"reply":["ATOM    460  O   THR A 115      -3.223  -3.292  12.371  1.00 32.41           O","ATOM    461  N   LEU A 116      -4.906  -2.608  11.031  1.00 35.77           N","ATOM    462  CA  LEU A 116      -4.423  -3.332   9.859  1.00 36.52           C","ATOM    463  C   LEU A 116      -4.413  -2.404   8.652  1.00 40.87           C","ATOM    464  O   LEU A 116      -5.349  -1.627   8.451  1.00 42.63           O"],"pred_next":[[-4.906,-2.608,11.031],[-4.423,-3.332,9.859],[-4.413,-2.404,8.652]],"psi_err":3.7,"knn_psi_err":20.9,"median":3.8,"n_prot":71},"moved":{"context_tail":["ATOM    457  N   THR A 115      15.067  19.362  17.697  1.00 31.93           N","ATOM    458  CA  THR A 115      13.609  19.324  17.722  1.00 32.67           C","ATOM    459  C   THR A 115      13.127  19.811  19.087  1.00 34.48           C"],"reply":["ATOM    460  O   THR A 115      13.548  19.287  20.123  1.00 32.55           O","ATOM    461  N   LEU A 116      12.243  20.807  19.085  1.00 34.60           N","ATOM    462  CA  LEU A 116      11.716  21.359  20.332  1.00 35.80           C","ATOM    463  C   LEU A 116      10.220  21.632  20.199  1.00 38.90           C","ATOM    464  O   LEU A 116       9.794  22.330  19.280  1.00 40.20           O"],"pred_next":[[-4.912,-2.613,11.035],[-4.406,-3.319,9.859],[-4.564,-2.451,8.613]],"psi_err":3.3,"knn_psi_err":20.9,"median":3.8,"n_prot":71}},"pdb_text":"(coordinates for the drawing, 31,212 characters, omitted)","true_next":[[-4.936,-2.677,11.049],[-4.421,-3.335,9.854],[-4.518,-2.369,8.691]],"axis":[-0.6747,0.49707,-0.54562],"angle_deg":174.61,"apart":0.021}
```

#### Checking every protein

A model's answer to the same question varies a little from one call to the next. We sent each of 71 proteins eight times as filed and eight times rotated at random, and measured how much the eight predicted ψ angles vary (their median pairwise difference). Rotating spreads Fable's answers no more than rewriting the file's serial numbers and B-factors does: the spread grows by 0.3° (95% interval −0.2° to +0.7°) against 0.6° for the rewrite.

**Figure: Rotating the protein changes the answers no more than asking again** (`equiv_strip`)

Fable 5.2: each dot is one of 71 proteins, sent 8 times as filed and 8 times rotated at random (the rotated answers rotated back); its position is how far apart those 8 answers are. Black bars: medians. Per protein, rotating changes this by +0.3° (95% interval −0.2 to +0.7); as a control, rewriting only the file's serial numbers and B-factors changes it by +0.6° (+0.1 to +0.9). Arrows: beyond 15°.

Data:

```json
{"n":71,"rep":8,"models":[{"name":"Fable 5.2","color":"fable","rows":[{"label":"same file, asked 8 times","v":[4.32,7.35,17.43,1.36,0.0,3.01,1.38,4.73,0.0,9.04,3.85,3.27,1.49,3.88,3.6,1.0,6.46,1.38,1.06,1.59,3.21,2.32,5.84,7.94,6.19,1.97,3.51,1.49,10.99,10.04,1.9,2.86,1.3,3.93,4.16,2.68,6.68,2.09,1.5,3.16,3.19,1.5,1.69,1.4,4.06,1.64,0.7,1.17,1.95,1.83,1.56,3.66,1.63,3.33,1.41,0.82,1.56,0.87,3.35,12.1,3.17,1.24,4.81,1.56,1.18,3.25,2.97,1.49,46.09,1.95,3.72],"med":[2.68,1.69,3.25]},{"label":"rotated at random, 8 times","v":[7.69,9.33,14.84,2.25,1.64,3.33,3.91,2.63,3.27,20.78,2.21,4.34,2.6,6.73,2.57,2.82,4.8,2.68,1.8,1.39,4.53,1.65,2.07,10.09,0.98,2.43,2.06,2.36,4.98,7.79,2.46,3.18,1.96,3.02,3.18,3.75,7.36,3.37,1.01,3.18,2.95,3.09,1.61,1.04,2.35,0.87,1.22,0.65,1.81,1.38,1.29,3.51,3.31,3.43,1.31,1.6,1.9,1.23,4.67,1.85,3.91,1.81,14.43,3.9,2.76,1.05,2.23,1.77,7.18,1.82,3.26],"med":[2.63,2.23,3.18]}],"diff":[0.32,-0.15,0.66],"text":[0.55,0.13,0.92]},{"name":"Opus 5.5","color":"opus55","rows":[{"label":"same file, asked 8 times","v":[3.16,6.54,8.19,3.78,1.52,2.21,5.79,4.94,3.57,4.51,10.02,14.69,3.14,6.71,5.58,1.26,4.28,4.79,2.91,2.16,4.91,2.66,7.35,12.45,138.4,2.19,2.83,2.12,3.25,3.25,9.71,4.95,2.36,1.59,5.54,6.64,2.72,4.0,17.87,7.08,3.33,2.38,3.69,3.47,2.44,2.76,2.63,3.25,2.78,4.52,4.06,11.16,4.01,2.63,2.37,2.33,3.44,2.0,6.47,4.62,2.8,2.77,26.5,1.06,2.77,3.0,5.11,1.95,5.82,2.64,8.74],"med":[3.47,3.0,4.51]},{"label":"rotated at random, 8 times","v":[10.61,7.7,7.09,6.83,5.07,6.86,10.71,10.74,6.98,21.55,5.15,8.61,3.99,7.71,8.24,7.5,6.41,17.71,2.37,3.52,9.58,3.78,6.36,14.1,12.96,4.05,6.27,4.1,11.05,7.36,6.1,6.21,2.64,5.5,5.56,5.2,10.15,2.15,4.5,7.76,4.21,3.91,2.01,1.38,3.84,4.87,5.12,2.21,5.31,3.55,3.93,12.4,3.16,2.65,4.36,6.9,3.63,3.39,6.13,3.36,2.47,1.76,16.42,3.29,1.99,2.25,3.49,4.24,3.97,5.69,7.45],"med":[5.2,4.21,6.27]}],"diff":[1.16,0.03,1.85],"text":[0.95,0.14,1.21]}]}
```

Other models do no better on the files as filed either, but their answers do not all rotate with the protein. Sent the same file again, DeepSeek V4.1 Flash and Qwen 3.8 give nearly the same answer; rotated, their answers differ by 13° and 17° more. Opus 5 and GPT-6.2 Astra add about 2°, the older Opus models 4° to 6°, and Kimi K3.1 Pro and Nemotron 3 Ultra over 60°: how far an answer moves with the protein mostly follows how well the model continues PDB files (every model, in the appendix: how far answers move, their error).

## What they learned is local

The next residue is a local question, and local geometry is everywhere in the PDB: every protein has helices, strands and turns. A protein's overall 3D shape, its fold, is not. We gave models the first 20 residues and the full sequence of a protein released after their training, and asked for the rest of the chain, 25 residues at a time, each round continuing from the model's own output.

**Figure: The task: continue the whole chain** (`task_chain`)

PDB 9TVB (72 amino acids), new, with no known relative: backbone cartoons, in the frame the model saw.

Data:

```json
{"kind":"chain","ask":"Continue the structure to the end of the chain.","steps":[{"label":"Given","sub":"the first 20 amino acids, and the full sequence"},{"label":"Fable 5.2 writes","sub":"the remaining 52, 25 at a time, each from its own earlier output"},{"label":"Scored","sub":"lDDT: how many short distances are kept"}],"given":20,"seq":"MGAARRIDPTQPYVKKKNIINFTVATENTHIHLADGQSFPVLKGEIIATDQQGNQFVELEKNLDDYVPVKKS","model":[[-14.48,-25.9],[-15.1,-23.67],[-14.67,-23.8],[-10.85,-23.87],[-10.02,-22.89],[-10.36,-23.96],[-11.31,-20.8],[-9.58,-20.13],[-11.77,-18.18],[-8.66,-17.46],[-6.84,-15.59],[-7.35,-11.76],[-7.59,-9.87],[-7.66,-6.22],[-9.81,-5.07],[-7.43,-3.43],[-9.71,-0.39],[-9.42,0.33],[-5.58,0.5],[-4.39,4.0],[-1.06,5.34],[0.23,1.91],[-0.05,0.55],[-2.36,-0.96],[-2.02,-1.07],[-3.0,-4.36],[-3.08,-5.49],[0.49,-6.8],[2.28,-4.77],[2.36,-2.22],[2.17,-3.81],[3.69,-1.93],[2.47,-2.68],[4.08,-2.09],[1.72,0.86],[3.25,2.64],[6.49,4.56],[9.48,2.22],[13.0,1.86],[15.18,-1.17],[17.55,-2.53],[19.96,-5.44],[18.74,-7.86],[20.58,-11.12],[22.12,-11.12],[18.73,-10.57],[17.48,-7.33],[14.33,-6.32],[12.22,-3.21],[12.43,-1.19],[9.4,0.99],[9.94,4.69],[9.89,5.27],[10.32,1.58],[12.86,-1.24],[10.86,-3.81],[12.39,-5.18],[10.44,-7.28],[11.91,-9.28],[9.53,-10.71],[10.76,-13.59],[9.4,-16.46],[7.61,-18.76],[8.83,-21.85],[12.39,-20.79],[11.7,-21.25],[10.06,-23.84],[8.0,-22.14],[8.36,-23.85],[5.27,-23.97],[6.13,-23.59],[4.17,-25.9]],"score":"0.37","ref":"0.89","truth":[[-14.48,-25.9],[-15.1,-23.67],[-14.67,-23.8],[-10.85,-23.87],[-10.02,-22.89],[-10.36,-23.96],[-11.31,-20.8],[-9.58,-20.13],[-11.77,-18.18],[-8.66,-17.46],[-6.84,-15.59],[-7.35,-11.76],[-7.59,-9.87],[-7.66,-6.22],[-9.81,-5.07],[-7.43,-3.43],[-9.71,-0.39],[-9.42,0.33],[-5.58,0.5],[-4.39,4.0],[-1.16,5.86],[-0.48,8.91],[1.53,11.96],[2.39,15.22],[1.59,18.04],[4.91,19.73],[3.01,22.72],[-0.43,24.35],[-2.71,22.86],[-6.22,21.56],[-7.67,18.08],[-9.67,17.91],[-12.66,15.57],[-13.51,13.86],[-16.61,16.12],[-14.22,19.13],[-15.03,20.16],[-11.83,21.51],[-10.95,21.52],[-8.04,23.58],[-5.28,22.03],[-2.12,23.46],[1.54,22.54],[2.04,20.18],[-1.46,18.63],[-1.76,14.83],[-3.49,13.6],[-4.89,10.08],[-5.14,8.61],[-6.88,5.3],[-6.21,2.93],[-9.2,4.39],[-7.6,7.86],[-9.9,9.43],[-8.0,11.94],[-8.89,13.48],[-7.19,15.44],[-6.82,13.25],[-5.86,14.41],[-2.57,13.29],[-4.49,12.14],[-6.52,9.71],[-3.53,7.78],[-4.16,5.16],[-7.31,4.2],[-5.01,2.61],[-2.54,-0.25],[0.21,-1.07],[-0.78,-3.5],[1.7,-6.33],[1.26,-8.98],[1.47,-12.57]],"truth3":[[-14.5,-25.9,-1.9],[-15.1,-23.7,-5.0],[-14.7,-23.8,-8.7],[-10.8,-23.9,-8.7],[-10.0,-22.9,-5.0],[-10.4,-24.0,-1.4],[-11.3,-20.8,0.5],[-9.6,-20.1,3.8],[-11.8,-18.2,6.2],[-8.7,-17.5,8.3],[-6.8,-15.6,5.5],[-7.3,-11.8,5.5],[-7.6,-9.9,2.3],[-7.7,-6.2,1.2],[-9.8,-5.1,-1.6],[-7.4,-3.4,-4.1],[-9.7,-0.4,-4.5],[-9.4,0.3,-0.7],[-5.6,0.5,-0.7],[-4.4,4.0,0.3],[-1.2,5.9,-0.3],[-0.5,8.9,1.8],[1.5,12.0,0.8],[2.4,15.2,2.5],[1.6,18.0,0.1],[4.9,19.7,-0.8],[3.0,22.7,-2.3],[-0.4,24.4,-2.1],[-2.7,22.9,-4.8],[-6.2,21.6,-5.4],[-7.7,18.1,-5.3],[-9.7,17.9,-8.6],[-12.7,15.6,-8.8],[-13.5,13.9,-12.1],[-16.6,16.1,-12.4],[-14.2,19.1,-12.2],[-15.0,20.2,-8.6],[-11.8,21.5,-7.1],[-10.9,21.5,-3.4],[-8.0,23.6,-2.0],[-5.3,22.0,-0.2],[-2.1,23.5,1.6],[1.5,22.5,1.8],[2.0,20.2,4.7],[-1.5,18.6,4.7],[-1.8,14.8,4.4],[-3.5,13.6,1.3],[-4.9,10.1,1.0],[-5.1,8.6,-2.5],[-6.9,5.3,-3.2],[-6.2,2.9,-6.1],[-9.2,4.4,-8.0],[-7.6,7.9,-7.8],[-9.9,9.4,-5.2],[-8.0,11.9,-3.0],[-8.9,13.5,0.3],[-7.2,15.4,3.1],[-6.8,13.2,6.2],[-5.9,14.4,9.7],[-2.6,13.3,11.2],[-4.5,12.1,14.3],[-6.5,9.7,12.1],[-3.5,7.8,10.8],[-4.2,5.2,13.5],[-7.3,4.2,11.5],[-5.0,2.6,8.9],[-2.5,-0.2,8.9],[0.2,-1.1,6.3],[-0.8,-3.5,3.6],[1.7,-6.3,4.2],[1.3,-9.0,1.5],[1.5,-12.6,2.6]],"model3":[[-14.5,-25.9,-1.9],[-15.1,-23.7,-5.0],[-14.7,-23.8,-8.7],[-10.8,-23.9,-8.7],[-10.0,-22.9,-5.0],[-10.4,-24.0,-1.4],[-11.3,-20.8,0.5],[-9.6,-20.1,3.8],[-11.8,-18.2,6.2],[-8.7,-17.5,8.3],[-6.8,-15.6,5.5],[-7.3,-11.8,5.5],[-7.6,-9.9,2.3],[-7.7,-6.2,1.2],[-9.8,-5.1,-1.6],[-7.4,-3.4,-4.1],[-9.7,-0.4,-4.5],[-9.4,0.3,-0.7],[-5.6,0.5,-0.7],[-4.4,4.0,0.3],[-1.1,5.3,-0.9],[0.2,1.9,-1.9],[-0.1,0.6,1.6],[-2.4,-1.0,4.2],[-2.0,-1.1,8.0],[-3.0,-4.4,9.6],[-3.1,-5.5,13.2],[0.5,-6.8,12.9],[2.3,-4.8,10.3],[2.4,-2.2,7.5],[2.2,-3.8,4.0],[3.7,-1.9,1.1],[2.5,-2.7,-2.4],[4.1,-2.1,-5.8],[1.7,0.9,-6.4],[3.2,2.6,-3.4],[6.5,4.6,-2.8],[9.5,2.2,-3.1],[13.0,1.9,-4.4],[15.2,-1.2,-5.3],[17.6,-2.5,-2.6],[20.0,-5.4,-2.4],[18.7,-7.9,0.3],[20.6,-11.1,1.0],[22.1,-11.1,-2.5],[18.7,-10.6,-4.1],[17.5,-7.3,-5.7],[14.3,-6.3,-3.8],[12.2,-3.2,-3.3],[12.4,-1.2,-0.1],[9.4,1.0,0.6],[9.9,4.7,1.3],[9.9,5.3,5.1],[10.3,1.6,6.0],[12.9,-1.2,6.0],[10.9,-3.8,4.0],[12.4,-5.2,0.9],[10.4,-7.3,-1.6],[11.9,-9.3,-4.5],[9.5,-10.7,-7.1],[10.8,-13.6,-9.3],[9.4,-16.5,-11.3],[7.6,-18.8,-8.9],[8.8,-21.9,-10.8],[12.4,-20.8,-9.9],[11.7,-21.2,-6.2],[10.1,-23.8,-3.9],[8.0,-22.1,-1.2],[8.4,-23.9,2.2],[5.3,-24.0,4.4],[6.1,-23.6,8.1],[4.2,-25.9,10.4]],"truthBB":"(coordinates for the drawing, 6,581 characters, omitted)","modelBB":"(coordinates for the drawing, 6,580 characters, omitted)","modelName":"Fable 5.2"}
```

We score whole chains by lDDT, from 0 to 1: how well the distances to every residue within 15 Å match the truth, so it also scores how parts of the chain pack together. Fable continues a whole chain well only where a related (homologous) protein's structure was public before its training. There it does about as well as copying the relative: 0.61 against 0.63 (13 proteins). Where none was (28 proteins), as for 9TVB above, it falls to 0.37, closer to a single ideal helix (0.23) than to ESMFold (0.87), a model built to fold proteins. Part of the gap is drift that builds up over the rest of the chain. Opus 5.5 is lower throughout.

**Figure: Fable continues a whole chain well only where a relative was known** (`chain`)

Each model gets the first 20 residues and the sequence of a protein released after its cutoff, and writes the rest; dots are proteins, the large dot and number the median, the line a 95% bootstrap interval. Below, in each group the protein whose Fable lDDT is nearest the group median (24BT, 9TVB), superposed on the residues that are scored.

| median lDDT [95% interval] | a known relative exists (n = 13) | no known relative (n = 28) |
| --- | --- | --- |
| ESMFold | 0.92 [0.88–0.96] | 0.87 [0.69–0.93] |
| Copy the relative | 0.63 [0.61–0.76] | – |
| Fable 5.2 | 0.61 [0.50–0.69] | 0.37 [0.35–0.47] |
| Opus 5.5 | 0.38 [0.34–0.44] | 0.28 [0.22–0.36] |
| Gemini 4 Carbon | 0.36 [0.31–0.37] | 0.32 [0.26–0.34] |
| GPT-6.2 Sol | 0.34 [0.25–0.36] | 0.28 [0.26–0.32] |
| GPT-6.2 Astra | 0.33 [0.27–0.37] | 0.29 [0.25–0.32] |
| Muse Spark 1.3 | 0.16 [0.09–0.17] | 0.14 [0.13–0.17] |
| Ideal helix | 0.29 [0.23–0.32] | 0.23 [0.18–0.31] |

Data:

```json
{"groups":[{"name":"A known relative exists","n":13,"rows":[{"label":"ESMFold","key":"esmfold","med":[0.92,0.883,0.964],"pts":[["21CP",0.918,0.948],["24BT",0.839,0.774],["43QX",0.919,0.915],["9T9Z",0.934,0.961],["9TA8",0.964,0.981],["9TFO",0.938,0.924],["9WU0",0.92,0.946],["9WYY",0.969,0.947],["9WYZ",0.783,0.543],["9XM8",0.871,0.82],["9XZ9",0.976,0.966],["9YMS",0.972,0.922],["9ZAP",0.883,0.875]]},{"label":"Copy the relative","key":"baseline","med":[0.632,0.611,0.764],"pts":[["21CP",0.681,0.792],["24BT",0.696,0.663],["43QX",0.614,0.743],["9T9Z",0.55,0.677],["9TA8",0.611,0.756],["9TFO",0.805,0.836],["9WU0",0.632,0.734],["9WYY",0.617,0.622],["9WYZ",0.608,0.469],["9XM8",0.784,0.805],["9XZ9",0.901,0.92],["9YMS",0.764,0.837],["9ZAP",0.555,0.639]]},{"label":"Fable 5.2","key":"fable","med":[0.612,0.503,0.688],"pts":[["21CP",0.358,0.202],["24BT",0.612,0.483],["43QX",0.602,0.468],["9T9Z",0.503,0.582],["9TA8",0.435,0.317],["9TFO",0.81,0.797],["9WU0",0.688,0.758],["9WYY",0.758,0.56],["9WYZ",0.365,0.204],["9XM8",0.631,0.585],["9XZ9",0.786,0.754],["9YMS",0.517,0.415],["9ZAP",0.676,0.72]],"gap":true},{"label":"Opus 5.5","key":"opus55","med":[0.378,0.339,0.437],"pts":[["21CP",0.314,0.244],["24BT",0.453,0.272],["43QX",0.382,0.334],["9T9Z",0.378,0.392],["9TA8",0.328,0.227],["9TFO",0.345,0.312],["9WU0",0.4,0.362],["9WYY",0.446,0.286],["9WYZ",0.263,0.219],["9XM8",0.366,0.253],["9XZ9",0.537,0.473],["9YMS",0.339,0.43],["9ZAP",0.437,0.334]]},{"label":"Gemini 4 Carbon","key":"carbon","med":[0.362,0.312,0.366],"pts":[["21CP",0.378,0.278],["24BT",0.366,0.192],["43QX",0.29,0.244],["9T9Z",0.312,0.191],["9TA8",0.242,0.176],["9TFO",0.405,0.23],["9WU0",0.247,0.133],["9WYY",0.336,0.288],["9WYZ",0.365,0.16],["9XM8",0.385,0.32],["9XZ9",0.362,0.221],["9YMS",0.323,0.329],["9ZAP",0.366,0.185]]},{"label":"GPT-6.2 Sol","key":"gpt","med":[0.339,0.25,0.36],"pts":[["21CP",0.36,0.247],["24BT",0.207,0.14],["43QX",0.339,0.232],["9T9Z",0.233,0.158],["9TA8",0.327,0.189],["9TFO",0.295,0.165],["9WU0",0.175,0.159],["9WYY",0.402,0.188],["9WYZ",0.25,0.149],["9XM8",0.339,0.263],["9XZ9",0.386,0.225],["9YMS",0.355,0.242],["9ZAP",0.42,0.193]]},{"label":"GPT-6.2 Astra","key":"astra","med":[0.327,0.265,0.37],"pts":[["21CP",0.428,0.329],["24BT",0.381,0.192],["43QX",0.265,0.145],["9T9Z",0.232,0.15],["9TA8",0.258,0.175],["9TFO",0.329,0.182],["9WU0",0.269,0.197],["9WYY",0.327,0.191],["9WYZ",0.361,0.206],["9XM8",0.314,0.198],["9XZ9",0.253,0.218],["9YMS",0.37,0.414],["9ZAP",0.384,0.206]]},{"label":"Muse Spark 1.3","key":"muse","med":[0.156,0.093,0.175],"pts":[["21CP",0.093,0.057],["24BT",0.093,0.065],["43QX",0.175,0.101],["9T9Z",0.166,0.085],["9TA8",0.196,0.124],["9TFO",0.156,0.145],["9WU0",0.084,0.086],["9WYY",0.288,0.178],["9WYZ",0.191,0.103],["9XM8",0.128,0.082],["9XZ9",0.088,0.092],["9YMS",0.122,0.108],["9ZAP",0.163,0.111]]},{"label":"Ideal helix","key":"helix","med":[0.291,0.231,0.319],"pts":[["21CP",0.352,0.201],["24BT",0.369,0.193],["43QX",0.283,0.243],["9T9Z",0.19,0.161],["9TA8",0.211,0.163],["9TFO",0.231,0.226],["9WU0",0.203,0.174],["9WYY",0.25,0.286],["9WYZ",0.35,0.201],["9XM8",0.291,0.217],["9XZ9",0.308,0.262],["9YMS",0.319,0.415],["9ZAP",0.31,0.229]],"gap":true}]},{"name":"No known relative","n":28,"rows":[{"label":"ESMFold","key":"esmfold","med":[0.871,0.694,0.93],"pts":[["10IB",0.687,0.724],["10UT",0.701,0.785],["10UV",0.961,0.974],["10UW",0.91,0.947],["11KP",0.963,0.982],["12TB",0.437,0.332],["13FC",0.838,0.867],["23AA",0.481,0.39],["27JK",0.864,0.889],["31KJ",0.675,0.68],["32XB",0.935,0.968],["33ZJ",0.929,0.93],["35SB",0.979,0.972],["35SL",0.801,0.804],["37TF",0.878,0.897],["9NVT",0.317,0.163],["9SCE",0.65,0.268],["9SMY",0.652,0.615],["9TFP",0.411,0.352],["9TVB",0.89,0.862],["9WIA",0.931,0.956],["9XBC",0.948,0.961],["9XGP",0.945,0.933],["9XKC",0.863,0.92],["9XPC",0.469,0.503],["9Z31",0.933,0.973],["9ZR2",0.909,0.946],["9ZXA",0.941,0.94]]},{"label":"Fable 5.2","key":"fable","med":[0.373,0.347,0.467],"pts":[["10IB",0.367,0.195],["10UT",0.309,0.273],["10UV",0.347,0.297],["10UW",0.32,0.31],["11KP",0.374,0.361],["12TB",0.324,0.206],["13FC",0.515,0.406],["23AA",0.513,0.345],["27JK",0.393,0.277],["31KJ",0.289,0.248],["32XB",0.521,0.501],["33ZJ",0.459,0.331],["35SB",0.6,0.521],["35SL",0.595,0.564],["37TF",0.361,0.292],["9NVT",0.285,0.205],["9SCE",0.475,0.147],["9SMY",0.388,0.295],["9TFP",0.223,0.141],["9TVB",0.372,0.177],["9WIA",0.348,0.229],["9XBC",0.442,0.318],["9XGP",0.754,0.78],["9XKC",0.314,0.178],["9XPC",0.293,0.195],["9Z31",0.476,0.47],["9ZR2",0.347,0.275],["9ZXA",0.667,0.471]],"gap":true},{"label":"Gemini 4 Carbon","key":"carbon","med":[0.315,0.258,0.337],"pts":[["10IB",0.279,0.205],["10UT",0.195,0.154],["10UV",0.211,0.155],["10UW",0.257,0.159],["11KP",0.185,0.133],["12TB",0.364,0.256],["13FC",0.569,0.468],["23AA",0.337,0.203],["27JK",0.222,0.128],["31KJ",0.337,0.269],["32XB",0.267,0.174],["33ZJ",0.315,0.137],["35SB",0.475,0.339],["35SL",0.417,0.324],["37TF",0.251,0.196],["9NVT",0.299,0.171],["9SCE",0.468,0.216],["9SMY",0.37,0.17],["9TFP",0.334,0.181],["9TVB",0.315,0.156],["9WIA",0.259,0.209],["9XBC",0.374,0.255],["9XGP",0.233,0.168],["9XKC",0.319,0.157],["9XPC",0.325,0.199],["9Z31",0.211,0.191],["9ZR2",0.247,0.171],["9ZXA",0.379,0.208]]},{"label":"GPT-6.2 Astra","key":"astra","med":[0.291,0.25,0.322],"pts":[["10IB",0.261,0.149],["10UT",0.175,0.159],["10UV",0.207,0.162],["10UW",0.236,0.146],["11KP",0.259,0.173],["12TB",0.291,0.194],["13FC",0.378,0.327],["23AA",0.331,0.251],["27JK",0.291,0.149],["31KJ",0.267,0.184],["32XB",0.239,0.2],["33ZJ",0.181,0.115],["35SB",0.457,0.215],["35SL",0.349,0.271],["37TF",0.314,0.223],["9NVT",0.229,0.145],["9SCE",0.388,0.147],["9SMY",0.402,0.307],["9TFP",0.325,0.19],["9TVB",0.331,0.21],["9WIA",0.241,0.192],["9XBC",0.322,0.24],["9XGP",0.292,0.232],["9XKC",0.331,0.193],["9XPC",0.258,0.269],["9Z31",0.192,0.181],["9ZR2",0.235,0.15],["9ZXA",0.3,0.156]]},{"label":"GPT-6.2 Sol","key":"gpt","med":[0.284,0.261,0.316],"pts":[["10IB",0.312,0.165],["10UT",0.26,0.192],["10UV",0.247,0.175],["10UW",0.27,0.185],["11KP",0.226,0.138],["12TB",0.364,0.186],["13FC",0.288,0.225],["23AA",0.176,0.121],["27JK",0.286,0.195],["31KJ",0.319,0.222],["32XB",0.283,0.166],["33ZJ",0.274,0.167],["35SB",0.217,0.163],["35SL",0.443,0.268],["37TF",0.258,0.174],["9NVT",0.262,0.181],["9SCE",0.46,0.136],["9SMY",0.488,0.348],["9TFP",0.326,0.168],["9TVB",0.354,0.162],["9WIA",0.267,0.187],["9XBC",0.154,0.121],["9XGP",0.295,0.228],["9XKC",0.253,0.175],["9XPC",0.358,0.192],["9Z31",0.233,0.168],["9ZR2",0.3,0.158],["9ZXA",0.332,0.169]]},{"label":"Opus 5.5","key":"opus55","med":[0.28,0.216,0.363],"pts":[["10IB",0.203,0.116],["10UT",0.211,0.178],["10UV",0.195,0.191],["10UW",0.221,0.163],["11KP",0.186,0.156],["12TB",0.321,0.199],["13FC",0.446,0.322],["23AA",0.369,0.256],["27JK",0.278,0.186],["31KJ",0.336,0.265],["32XB",0.272,0.184],["33ZJ",0.275,0.147],["35SB",0.511,0.402],["35SL",0.442,0.246],["37TF",0.357,0.304],["9NVT",0.197,0.133],["9SCE",0.433,0.132],["9SMY",0.415,0.332],["9TFP",0.2,0.159],["9TVB",0.283,0.256],["9WIA",0.169,0.178],["9XBC",0.379,0.281],["9XGP",0.471,0.433],["9XKC",0.337,0.182],["9XPC",0.277,0.308],["9Z31",0.184,0.137],["9ZR2",0.163,0.144],["9ZXA",0.394,0.19]]},{"label":"Muse Spark 1.3","key":"muse","med":[0.145,0.131,0.174],"pts":[["10IB",0.115,0.076],["10UT",0.13,0.103],["10UV",0.132,0.104],["10UW",0.141,0.1],["11KP",0.082,0.074],["12TB",0.335,0.231],["13FC",0.1,0.072],["23AA",0.21,0.145],["27JK",0.12,0.076],["31KJ",0.121,0.115],["32XB",0.132,0.086],["33ZJ",0.166,0.105],["35SB",0.12,0.155],["35SL",0.103,0.086],["37TF",0.174,0.092],["9NVT",0.18,0.137],["9SCE",0.226,0.08],["9SMY",0.264,0.173],["9TFP",0.212,0.111],["9TVB",0.246,0.129],["9WIA",0.15,0.133],["9XBC",0.074,0.062],["9XGP",0.194,0.108],["9XKC",0.158,0.075],["9XPC",0.142,0.11],["9Z31",0.14,0.117],["9ZR2",0.147,0.1],["9ZXA",0.196,0.111]]},{"label":"Ideal helix","key":"helix","med":[0.228,0.179,0.311],"pts":[["10IB",0.183,0.113],["10UT",0.126,0.083],["10UV",0.12,0.091],["10UW",0.13,0.097],["11KP",0.157,0.138],["12TB",0.319,0.202],["13FC",0.388,0.324],["23AA",0.342,0.264],["27JK",0.175,0.103],["31KJ",0.26,0.243],["32XB",0.148,0.075],["33ZJ",0.232,0.145],["35SB",0.393,0.346],["35SL",0.351,0.322],["37TF",0.142,0.082],["9NVT",0.187,0.122],["9SCE",0.487,0.22],["9SMY",0.391,0.32],["9TFP",0.187,0.118],["9TVB",0.224,0.139],["9WIA",0.133,0.089],["9XBC",0.335,0.242],["9XGP",0.236,0.226],["9XKC",0.302,0.176],["9XPC",0.281,0.28],["9Z31",0.143,0.09],["9ZR2",0.195,0.127],["9ZXA",0.323,0.183]],"gap":true}]}],"views":"(coordinates for the drawing, 48,926 characters, omitted)"}
```

## Thinking is not intrinsic understanding

So far Fable and Opus 5.5 answered directly, from their intrinsic understanding. Here we let them think first: work it out step by step in words, as a person works through a math problem (what providers call reasoning).

On the next residue, when Fable thinks, it often answers worse. At medium reasoning effort, an API setting, it decides for itself whether to think, and it thinks on 57 of the 123 cases (three cuts in each of the 41 new proteins). Those cases were not harder: without thinking, at low effort, its median error on them was 3.9°. With thinking, 23.0°. On the 66 cases where it did not think, nothing changes. At high effort it thinks every time, and 112 of the 123 cases get worse.

**Figure: The same cases get worse when Fable thinks** (`think_scatter`)

Fable 5.2, next residue, 123 cases from new proteins, PDB. Each dot is one case: its ψ error with more effort (x) against the same case at low effort, where Fable never thinks on this task (y). At medium effort: **red**, the 57 cases where Fable chose to think, median 3.9° without thinking and 23.0° with it; gray, the 66 where it did not, 30 of them worse, as asking the same question twice would give. At high effort, where Fable thinks every time: 112 of 123 worse, median 4.4° to 37.5°. Both axes run to 180°, the largest possible error. Dashed: the same error at both settings.

Data:

```json
{"panels":[{"level":"medium","pts":[[15.21,4.51,0],[2.84,25.81,0],[0.89,1.31,0],[16.88,20.03,0],[166.9,1.3,1],[2.9,3.68,1],[155.15,24.8,1],[33.53,15.98,1],[9.04,23.79,0],[5.56,3.29,0],[16.64,15.13,0],[1.1,6.83,0],[8.4,0.34,1],[15.6,4.77,1],[109.55,26.18,1],[16.47,6.07,1],[29.91,5.57,1],[2.57,0.46,0],[5.74,3.06,0],[7.02,1.57,0],[25.87,3.28,1],[5.14,10.12,0],[11.77,14.18,0],[126.0,4.36,1],[6.96,6.95,0],[2.97,9.24,0],[73.77,7.29,1],[42.84,8.64,1],[9.82,9.89,0],[102.05,6.07,1],[34.01,5.87,1],[3.24,3.64,1],[0.49,2.7,0],[0.68,6.6,0],[2.15,4.1,0],[6.03,5.37,0],[59.36,6.84,1],[0.44,7.28,0],[4.02,0.61,0],[8.85,1.0,1],[31.13,6.74,1],[36.44,11.38,1],[17.21,2.32,1],[5.86,0.46,0],[151.4,2.16,1],[1.11,0.75,0],[7.72,4.05,1],[12.99,9.58,1],[18.88,3.5,1],[1.66,0.78,1],[7.51,11.48,0],[4.46,2.21,1],[0.84,5.91,1],[6.83,1.27,1],[3.8,1.05,0],[36.98,3.9,1],[10.21,0.7,1],[4.72,10.6,0],[18.57,6.33,1],[0.22,1.2,0],[4.48,1.76,1],[6.93,7.64,0],[17.5,10.88,0],[5.75,3.26,1],[10.11,9.54,0],[128.0,2.45,1],[0.8,0.87,0],[4.11,2.11,0],[0.94,4.1,0],[8.89,4.69,0],[6.2,9.71,0],[2.62,1.06,0],[1.42,0.27,0],[35.68,5.08,1],[4.21,1.72,0],[1.04,0.98,0],[0.72,2.66,0],[22.97,5.0,1],[0.02,3.37,1],[0.13,0.23,0],[1.94,1.52,0],[2.24,2.31,0],[74.05,22.55,1],[21.94,0.27,1],[169.11,4.97,1],[0.53,0.74,0],[12.25,0.55,1],[4.81,0.62,0],[17.39,2.7,1],[4.02,3.09,0],[2.04,3.32,1],[16.46,4.15,1],[6.31,2.14,1],[6.13,5.62,0],[14.22,11.62,0],[0.27,2.44,0],[81.6,0.68,1],[18.77,25.44,1],[9.13,8.0,0],[9.82,13.71,0],[170.11,0.35,1],[6.64,12.71,0],[3.49,6.24,0],[7.88,2.48,0],[5.6,8.51,0],[77.14,3.61,1],[7.52,5.87,0],[4.83,0.13,0],[15.36,18.7,0],[4.51,7.15,0],[30.53,1.96,1],[12.08,13.06,0],[6.77,0.74,1],[1.62,5.27,0],[17.8,17.98,0],[117.36,4.46,1],[0.21,5.32,0],[99.56,9.12,1],[12.68,6.5,0],[50.48,20.11,1],[86.33,0.59,1],[10.84,19.98,1],[3.01,4.17,0]],"think":{"worse":50,"n":57,"low":3.9,"eff":23.0},"no":{"worse":30,"n":66,"low":5.3,"eff":4.8}},{"level":"high","pts":[[85.2,25.81,1],[13.74,1.31,1],[8.1,4.51,1],[156.7,20.03,1],[30.77,3.68,1],[162.44,24.8,1],[66.07,15.98,1],[139.69,1.3,1],[90.3,3.29,1],[37.91,23.79,1],[91.32,15.13,1],[34.32,0.34,1],[46.5,4.77,1],[106.55,6.83,1],[129.98,26.18,1],[31.74,6.07,1],[26.22,5.57,1],[43.41,10.12,1],[6.04,3.06,1],[138.58,1.57,1],[104.72,0.46,1],[15.73,3.28,1],[136.14,4.36,1],[14.12,14.18,1],[124.23,9.24,1],[16.94,8.64,1],[5.05,9.89,1],[47.84,6.95,1],[33.82,7.29,1],[167.1,5.87,1],[116.83,6.07,1],[47.71,4.1,1],[24.76,2.7,1],[104.31,3.64,1],[15.75,6.6,1],[0.94,6.84,1],[42.11,6.74,1],[61.22,11.38,1],[17.65,7.28,1],[41.4,0.61,1],[46.78,1.0,1],[11.61,5.37,1],[8.86,2.32,1],[44.68,2.16,1],[18.73,0.46,1],[6.52,0.75,1],[19.57,4.05,1],[40.97,9.58,1],[128.6,3.5,1],[6.76,5.91,1],[10.69,11.48,1],[25.84,0.78,1],[22.56,2.21,1],[2.5,1.05,1],[44.87,3.9,1],[6.13,1.27,1],[0.16,6.33,1],[17.48,0.7,1],[0.56,10.6,1],[15.03,1.2,1],[5.08,1.76,1],[165.44,10.88,1],[0.7,9.54,1],[3.32,0.87,1],[118.21,2.11,1],[83.42,3.26,1],[151.19,2.45,1],[37.75,4.1,1],[11.48,7.64,1],[51.96,9.71,1],[9.78,1.06,1],[18.76,0.98,1],[38.4,2.66,1],[13.43,4.69,1],[44.51,5.08,1],[50.11,0.27,1],[45.9,1.72,1],[42.22,3.37,1],[164.56,4.97,1],[16.57,0.23,1],[21.39,5.0,1],[11.85,1.52,1],[19.36,22.55,1],[33.92,2.31,1],[65.69,0.27,1],[22.1,0.74,1],[167.8,0.62,1],[14.81,0.55,1],[49.68,4.15,1],[68.81,3.09,1],[21.59,2.14,1],[4.25,3.32,1],[25.51,2.7,1],[2.84,5.62,1],[75.17,0.68,1],[12.0,11.62,1],[93.31,2.44,1],[37.48,25.44,1],[16.53,13.71,1],[178.22,8.0,1],[23.35,2.48,1],[114.34,0.35,1],[12.39,6.24,1],[6.58,8.51,1],[21.34,12.71,1],[58.78,3.61,1],[29.88,7.15,1],[99.41,0.13,1],[163.81,5.87,1],[27.05,18.7,1],[163.41,1.96,1],[21.74,5.27,1],[1.26,13.06,1],[173.97,0.74,1],[151.54,4.46,1],[58.77,17.98,1],[62.7,5.32,1],[34.2,9.12,1],[66.03,20.11,1],[71.67,19.98,1],[57.81,6.5,1],[84.2,0.59,1],[31.05,4.17,1]],"think":{"worse":112,"n":123,"low":4.4,"eff":37.5},"no":{"worse":0,"n":0,"low":null,"eff":null}}]}
```

The effect depends on whether the model knew the answer. GPT-6.2 Sol, which did not beat the fragment baseline, gets better with more effort, from 21.1° to 11.1°, and stops at about the baseline. Opus 5.5 gets worse on the next residue at higher effort too, from 5.9° to 13.4°, though its replies, thinking included, stay about 200 tokens long: for Opus the setting itself changes the answer (all three models, by effort, in the appendix).

Where a model's intrinsic understanding holds the answer, more effort gets in the way (for Fable, through thinking); where it does not, thinking helps (on the next residue, only up to about the fragment baseline).

## Other models work out 3D geometry too

No other model clearly beats the fragment baseline in PDB. Do they lack 3D geometry, or only the format? To separate the two, we need a task that can test geometry alone. We use docking: we take two protein chains bound together (a dimer), move one away from the other and rotate it, and ask the model to put it back, given up to four contact pairs, residues whose C-alphas are within 8 Å in the complex. We start with no contacts, where the model must find the fit itself, then give four, which make it a question of geometry alone. Below, 9TVB again, now as a dimer.

**Figure: The task: docking** (`task_dock`)

PDB 9TVB, a new dimer, as backbone cartoons; the shadow is the true B. B was given 80 Å from A, center to center, and is shown nearer here. GPT-6.2 Sol, given 4 pairs of residues in contact, wrote 75 of B's 76 C-alpha lines; B moves to the rigid fit of them (within 0.3 Å). DockQ is acceptable from 0.23; B left where it was given would score 0.00. Below, we also ask for just the rigid move (R, t).

Data:

```json
{"A":"(coordinates for the drawing, 6,548 characters, omitted)","namesA":["MET","GLY","ALA","ALA","ARG","ARG","ILE","ASP","PRO","THR","GLN","PRO","TYR","VAL","LYS","LYS","LYS","ASN","ILE","ILE","ASN","PHE","THR","VAL","ALA","THR","GLU","ASN","THR","HIS","ILE","HIS","LEU","ALA","ASP","GLY","GLN","SER","PHE","PRO","VAL","LEU","LYS","GLY","GLU","ILE","ILE","ALA","THR","ASP","GLN","GLN","GLY","ASN","GLN","PHE","VAL","GLU","LEU","GLU","LYS","ASN","LEU","ASP","ASP","TYR","VAL","PRO","VAL","LYS","LYS","SER"],"B":"(coordinates for the drawing, 6,797 characters, omitted)","namesB":["MET","GLY","ALA","ALA","ARG","ARG","ILE","ASP","PRO","THR","GLN","PRO","TYR","VAL","LYS","LYS","LYS","ASN","ILE","ILE","ASN","PHE","THR","VAL","ALA","THR","GLU","ASN","THR","HIS","ILE","HIS","LEU","ALA","ASP","GLY","GLN","SER","PHE","PRO","VAL","LEU","LYS","GLY","GLU","ILE","ILE","ALA","THR","ASP","GLN","GLN","GLY","ASN","GLN","PHE","VAL","GLU","LEU","GLU","LYS","ASN","LEU","ASP","ASP","TYR","VAL","PRO","VAL","LYS","LYS","SER","SER","LEU","TYR","GLU"],"Btrue":"(coordinates for the drawing, 6,840 characters, omitted)","start":[75.46,0.0,1.58],"end":[7.55,0.17,-0.45],"axis":[0.24,0.93,0.28],"angle":111.28,"ctrue":[7.11,0.0,-1.49],"rA":32.2,"rB":32.8,"axisT":[0.23132,0.94986,0.21037],"angleT":134.372,"model":"GPT-6.2 Sol","dockq":"0.48","left":"0.00","fit":"0.3","written":75,"nB":76}
```

With no contacts, the model has to work out how the two surfaces fit, as a docking program or AlphaFold-Multimer would, from their shape, chemistry and co-evolution. Asked for the rigid move, a rotation *R* and a shift *t*, Fable puts it back acceptably (DockQ ≥ 0.23, computed on C-alphas; 0.23 is the usual threshold for an acceptable pose) in 10 of 20 well-known complexes (figure), and says why: "This looks like a haemoglobin α chain (A) and β chain (B), so I placed chain B to form the α1β1 dimer." It places none of 20 obscure complexes (every set, in the appendix) and none of 44 new ones; on those, no other model places more than two. As with folding, they fit two chains together only when they have seen the complex.

Four contact pairs change that: they fix where the moved chain must go, and a solver that sees only the pairs puts it back 90% of the time. Docking becomes a geometry puzzle that needs no biology, so the scores below are not docking accuracies.

Asked to write the moved chain as PDB, over a hundred lines of new coordinates, Fable places 89% of the chains. GPT-6.2 Sol places 30% and Astra 45%: most of their other replies decline to rewrite chain B, or give code instead of coordinates (appendix). So we wrote structures the way 3D software and SVG describe a scene: a hierarchy from whole to parts (chains, then helices and strands, then atoms), each placed in the frame of the one above. Putting the chain back is then setting the pose of one object.

**Figure: The same dimer as a PDB file and as a scene** (`format`)

A real dimer (9TVB) in both formats; hover to read a part. PDB lists atoms one by one, each with absolute x y z. The scene, inspired by Xi Fu's MoleculeSVG, goes from the whole to its parts, each object in its own frame placed in its parent's. Our PDB files hold only atom records; a PDB file can also mark helices and strands, but as labels, not as frames.

Data:

```json
{"pdb_id":"9TVB","len_a":72,"len_b":76,"pdb":"(coordinates for the drawing, 41,367 characters, omitted)","scene":{"head":["chains (frame: centre, then unit z and x axes; elements are written in their chain's frame)","id cx cy cz zx zy zz xx xy xz"],"a_row":"A -1.5 -4.4 -15.0 -0.371 0.699 0.611 0.904 0.423 0.064","b_row":3,"b_text":"B -19.7 -12.2 -92.5 0.799 0.334 0.501 0.542 -0.760 -0.359","chains":[{"id":"A","elements":["S1 L 1 19 1.9 0.5 -19.7 -0.15 -0.00 0.99 -0.34 -0.94 -0.05","S2 E 20 24 -3.5 -3.9 4.7 -0.36 -0.22 0.90 0.92 0.09 0.39","S3 L 25 28 -2.6 -5.9 17.1 0.51 0.35 0.78 0.69 0.36 -0.62","S4 E 29 32 6.0 -1.0 15.1 0.66 0.36 -0.66 0.66 0.15 0.73","S5 L 33 37 14.1 2.8 11.2 -0.20 0.42 0.89 -0.94 -0.33 -0.05","S6 E 38 41 4.9 2.8 16.7 -0.96 -0.22 0.17 0.04 -0.73 -0.69","S7 L 42 45 -5.2 -1.6 16.6 -0.65 0.05 -0.76 0.76 0.06 -0.65","S8 E 46 50 -0.7 -0.7 5.6 0.66 -0.08 -0.75 0.75 -0.08 0.66","S9 L 51 54 7.0 -1.7 1.1 0.11 0.49 0.86 -0.99 0.13 0.05","S10 E 55 58 -0.2 3.2 8.1 -0.90 0.39 0.19 -0.38 -0.51 -0.77","S11 L 59 59 -8.0 5.9 9.0 0.00 0.00 1.00 -0.99 -0.10 0.00","S12 H 60 65 -10.9 5.6 3.3 0.15 0.11 -0.98 0.17 -0.98 -0.09","S13 L 66 72 -7.4 -3.3 -8.8 0.17 -0.62 -0.77 -0.75 -0.59 0.31"],"n_res":[19,5,4,4,5,4,4,5,4,4,1,6,7],"res_example":"1 M -2.1 0.7 -12.3"},{"id":"B","elements":["S1 L 1 1 6.5 1.0 -32.2 0.00 0.00 1.00 -1.00 0.05 0.00","S2 H 2 6 3.3 1.1 -28.0 -0.96 -0.19 0.20 0.17 0.14 0.97","S3 L 7 20 -0.1 2.0 -12.7 0.34 -0.28 0.90 -0.94 -0.11 0.32","S4 E 21 24 -3.6 -4.4 7.0 -0.29 -0.05 0.96 0.96 0.00 0.29","S5 L 25 28 -2.0 -4.8 18.0 0.53 0.46 0.71 0.65 0.31 -0.69","S6 E 29 32 5.8 -0.3 14.2 0.46 0.36 -0.81 0.19 0.85 0.48","S7 L 33 37 10.8 5.8 8.1 0.46 -0.00 0.89 -0.86 -0.27 0.44","S8 E 38 41 5.4 3.4 16.2 -0.92 -0.17 0.36 -0.17 -0.65 -0.74","S9 L 42 45 -4.6 -0.5 17.3 -0.62 -0.11 -0.78 0.78 0.07 -0.63","S10 E 46 49 -1.3 -0.5 7.4 0.72 -0.15 -0.68 0.69 -0.01 0.73","S11 L 50 54 6.8 -2.0 1.7 0.26 0.53 0.81 -0.96 0.26 0.14","S12 E 55 58 0.0 3.6 8.0 -0.94 0.30 0.17 -0.35 -0.76 -0.55","S13 L 59 59 -8.2 5.3 8.8 0.00 0.00 1.00 -1.00 -0.07 0.00","S14 H 60 65 -11.0 5.1 3.2 0.18 0.20 -0.96 0.22 -0.96 -0.16","S15 L 66 70 -7.6 -2.3 -5.5 0.15 -0.90 -0.41 0.98 0.08 0.18","S16 H 71 74 -1.3 -9.7 -8.1 0.86 0.46 -0.20 0.43 -0.88 -0.19","S17 L 75 76 4.6 -12.1 -9.9 0.88 -0.04 -0.48 -0.21 0.86 -0.46"],"n_res":[1,5,14,4,4,4,5,4,4,4,5,4,1,6,5,4,2],"res_example":"1 M 0.0 0.0 0.0"}],"n_lines":220,"tokens":3803}}
```

With the same atoms written this way, in the prompt and in the answer, GPT-6.2 Sol places 82% and GPT-6.2 Astra 89%. Asked for the rigid move (*R*, *t*) instead, Sol places 84% and Astra 93%, close to the solver (every answer form, in the appendix). Muse Spark 1.3 also does better with the rigid move (77%) than in PDB (55%). Opus 5.5 is the exception: it places 45% in PDB and 25% with the rigid move, for reasons we have not established.

**Figure** (`docking-fig`)

Share of 44 dimers released after every model's cutoff where the model put chain B back acceptably from 4 contact pairs (DockQ ≥ 0.23). Same task, three answer forms: rewrite chain B's coordinates in PDB; from the same PDB input, give only the rotation and shift (R, t); or edit chain B's one frame row in a scene file with the same content. A reply with no usable chain B counts as a miss; in PDB that is 43% of GPT-6.2 Astra's replies and 57% of Sol's (appendix). The number above each bar is the share, in percent. Dashed: a solver that only satisfies the contacts.

| model | answer | 0 | 1 | 2 | 4 contacts | no chain B at 4 |
| --- | --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra | rewrite chain B in PDB | 0% | 7% | 32% | 45% | 43% |
|  | give only R, t | 2% | 20% | 48% | 93% | 0% |
|  | scene: chain B's frame row | 5% | 18% | 52% | 89% | 0% |
| GPT-6.2 Sol | rewrite chain B in PDB | 0% | 9% | 30% | 30% | 57% |
|  | give only R, t | 2% | 14% | 52% | 84% | 2% |
|  | scene: chain B's frame row | 0% | 14% | 45% | 82% | 0% |
| Fable 5.2 | rewrite chain B in PDB | 0% | 2% | 57% | 89% | 0% |
|  | give only R, t | 0% | 7% | 66% | 89% | 0% |
|  | scene: chain B's frame row | 2% | 20% | 55% | 82% | 0% |
| Muse Spark 1.3 | rewrite chain B in PDB | 0% | 7% | 34% | 55% | 0% |
|  | give only R, t | 0% | 5% | 41% | 77% | 0% |
|  | scene: chain B's frame row | 0% | 9% | 36% | 36% | 0% |
| Opus 5.5 | rewrite chain B in PDB | 0% | 11% | 39% | 45% | 0% |
|  | give only R, t | 0% | 7% | 14% | 25% | 0% |
|  | scene: chain B's frame row | 2% | 20% | 41% | 39% | 0% |
| solver | contacts only | – | 6% | 55% | 90% |  |

Data:

```json
{"models":["gpt-6.2-astra","gpt-6.2-sol","claude-fable-5-2","muse-spark-1.3","claude-opus-5-5"],"rates":{"gpt-6.2-astra":{"pdb":{"0":{"k":0,"acc":0.0,"placed":0.9318,"n":44},"1":{"k":3,"acc":0.0682,"placed":0.8864,"n":44},"2":{"k":14,"acc":0.3182,"placed":0.8409,"n":44},"4":{"k":20,"acc":0.4545,"placed":0.5682,"n":44}},"pdb_rt":{"0":{"k":1,"acc":0.0227,"placed":1.0,"n":44},"1":{"k":9,"acc":0.2045,"placed":1.0,"n":44},"2":{"k":21,"acc":0.4773,"placed":1.0,"n":44},"4":{"k":41,"acc":0.9318,"placed":1.0,"n":44}},"scene":{"0":{"k":2,"acc":0.0455,"placed":1.0,"n":44},"1":{"k":8,"acc":0.1818,"placed":1.0,"n":44},"2":{"k":23,"acc":0.5227,"placed":1.0,"n":44},"4":{"k":39,"acc":0.8864,"placed":1.0,"n":44}}},"gpt-6.2-sol":{"pdb":{"0":{"k":0,"acc":0.0,"placed":0.6364,"n":44},"1":{"k":4,"acc":0.0909,"placed":0.8864,"n":44},"2":{"k":13,"acc":0.2955,"placed":0.6591,"n":44},"4":{"k":13,"acc":0.2955,"placed":0.4318,"n":44}},"pdb_rt":{"0":{"k":1,"acc":0.0227,"placed":1.0,"n":44},"1":{"k":6,"acc":0.1364,"placed":1.0,"n":44},"2":{"k":23,"acc":0.5227,"placed":1.0,"n":44},"4":{"k":37,"acc":0.8409,"placed":0.9773,"n":44}},"scene":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":6,"acc":0.1364,"placed":1.0,"n":44},"2":{"k":20,"acc":0.4545,"placed":1.0,"n":44},"4":{"k":36,"acc":0.8182,"placed":1.0,"n":44}}},"claude-fable-5-2":{"pdb":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":1,"acc":0.0227,"placed":1.0,"n":44},"2":{"k":25,"acc":0.5682,"placed":1.0,"n":44},"4":{"k":39,"acc":0.8864,"placed":1.0,"n":44}},"pdb_rt":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":3,"acc":0.0682,"placed":1.0,"n":44},"2":{"k":29,"acc":0.6591,"placed":1.0,"n":44},"4":{"k":39,"acc":0.8864,"placed":1.0,"n":44}},"scene":{"0":{"k":1,"acc":0.0227,"placed":1.0,"n":44},"1":{"k":9,"acc":0.2045,"placed":1.0,"n":44},"2":{"k":24,"acc":0.5455,"placed":1.0,"n":44},"4":{"k":36,"acc":0.8182,"placed":1.0,"n":44}}},"muse-spark-1.3":{"pdb":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":3,"acc":0.0682,"placed":1.0,"n":44},"2":{"k":15,"acc":0.3409,"placed":1.0,"n":44},"4":{"k":24,"acc":0.5455,"placed":1.0,"n":44}},"pdb_rt":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":2,"acc":0.0455,"placed":1.0,"n":44},"2":{"k":18,"acc":0.4091,"placed":1.0,"n":44},"4":{"k":34,"acc":0.7727,"placed":1.0,"n":44}},"scene":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":4,"acc":0.0909,"placed":1.0,"n":44},"2":{"k":16,"acc":0.3636,"placed":1.0,"n":44},"4":{"k":16,"acc":0.3636,"placed":1.0,"n":44}}},"claude-opus-5-5":{"pdb":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":5,"acc":0.1136,"placed":0.9773,"n":44},"2":{"k":17,"acc":0.3864,"placed":0.9773,"n":44},"4":{"k":20,"acc":0.4545,"placed":1.0,"n":44}},"pdb_rt":{"0":{"k":0,"acc":0.0,"placed":1.0,"n":44},"1":{"k":3,"acc":0.0682,"placed":1.0,"n":44},"2":{"k":6,"acc":0.1364,"placed":1.0,"n":44},"4":{"k":11,"acc":0.25,"placed":1.0,"n":44}},"scene":{"0":{"k":1,"acc":0.0227,"placed":1.0,"n":44},"1":{"k":9,"acc":0.2045,"placed":1.0,"n":44},"2":{"k":18,"acc":0.4091,"placed":1.0,"n":44},"4":{"k":17,"acc":0.3864,"placed":1.0,"n":44}}}},"solver":{"1":0.0627,"2":0.5455,"4":0.8951},"n_complex":44}
```

GPT does not continue PDB files the way Claude does, so its geometry comes from elsewhere, likely from the 3D math and code it has learned. It reads PDB well enough to put the chain back; what holds it back is writing it. And here, where no model knows the answer in advance, thinking helps: docking replies include some thinking even at the lowest setting, about 700 tokens for Sol and 1,700 for Fable, and with more effort Fable, Opus 5.5 and Sol all place more chains (appendix).

## Conclusion

The pretraining of frontier models has reached atomic coordinates. Two Claude models learned the PDB format, and what they learned is geometry: it holds on proteins released after their training and rotates with the protein.

What they learned is still local: they cannot yet fold a new protein, or fit two chains together without clues, unless they have seen it or a relative. Protein work with [Dream-Folding-Bench](https://arxiv.org/abs/2612.05675) and [OpenAI's GPT-6](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) uses reasoning and tool calls, a different question from ours.

Thinking does not yet build on what a model learned: Fable continues a backbone best when it does not think. Other models work out 3D geometry too, but a PDB file hides much of GPT's; the rigid move shows it.

## Discussion

**Why SE(3).** Predicting data compresses it, and data compresses best into the rules that produce it; a rule that many kinds of data share is learned once. PDB files sit in arbitrary frames, so their numbers follow only from SE(3), the rotations and shifts that also move a room or a shape in code. Other models use SE(3) when asked (GPT-6.2 Astra returns the rotation and shift), but apply it unasked only as far as they compressed PDB files: Fable's answer rotates with the file, DeepSeek's and Qwen's far less (appendix). What they found is local; we believe the rules of the whole fold are in the same data, waiting for larger scale and better pretraining data.

**Figure** (`ctw_shared`)

One rotation moves both: turning a room and turning a protein are the same rigid motion, an element of SE(3). Drag either to turn the two together. From Compressing the World.

**Three ways to answer.** Intrinsic understanding is those rules, used at once, like intuition. Thinking works step by step over them but cannot replace them. Tools sit outside: exact ones, like a calculator, stay there; a learned one, like a structure predictor, is itself compressed data, which a general model can take in. We believe the three will be trained to work together.

**Figure** (`ctw_layers`)

Three ways a model can answer; one answer can use all three. From Compressing the World.

AlphaFold 3 is itself a compression of the PDB and related data. We believe nothing in principle stops a general model, compressing the same data and much more, from predicting structures better than it. The longer argument is in [Compressing the World](https://xinmingtu.cn/blog/2026/compressing-the-world/).

## Data and code

Every prompt, reply, score and the code are in [github.com/phylobio/llm-protein-structure](https://github.com/phylobio/llm-protein-structure). If you want to know more than we wrote here, ask your agent to look. For agents, this page is also [Markdown](https://phylo.bio/research/index.md), with every figure's numbers.

## Acknowledgments

We thank Bozitao Zhong, Jiarui Lu, Kexin Huang, Yuanhao Qu and Leo Tianlai Chen for reading the draft and for their comments.

## Citation

```
@misc{tu2026structure,
  title  = {LLMs can learn PDB files and 3D geometry},
  author = {Tu, Xinming and Fu, Xi},
  year   = {2026},
  month  = {dec},
  url    = {https://phylo.bio/research/llm-protein-structure}
}
```

## Appendix

### How we ran it

#### Limitations

The evidence that these models learned PDB files is behavioral; we have not seen their training data. The plain table differs from PDB in several ways at once (one row per residue, no atom or residue labels, two decimals); we did not test which of them matters. Each prompt got one reply, except in the rotation check, which sends each protein eight times. The lowest reasoning setting is not the same for every model: in docking, Opus 5.5 writes no thinking, GPT-6.2 Sol about 700 tokens and Fable about 1,700. The docking sets are mostly homodimers, the chains come without side chains, and the pairs we give are C-alpha pairs within 8 Å, which makes the puzzle easier than real docking. DockQ is computed on C-alphas, and its 0.23 threshold was set for the full-atom version. Many of the new proteins had an AlphaFold prediction public before the models' training; a model that had memorized those would continue whole chains far better than it does (0.37 where no relative was public, against 0.87 for ESMFold). Groups of 20 to 90 structures leave differences of a few degrees or about ten points within noise.

#### Models and settings

Claude Fable 5.2, Opus 5.5, Opus 5, Opus 4.8 and Opus 4.7; GPT-6.2 Astra and Sol, and GPT-6.3 Astra (added December 12, 2026; its training cutoff is not published); Gemini 4 Carbon and Neon; Muse Spark 1.3; and the open-weight DeepSeek V4.1 Flash, Qwen 3.8, Kimi K3.1 Pro, MiniMax M3, Nemotron 3 Ultra and GLM 5.3 (stopped partway; see the open-weight appendix). Each at its lowest reasoning setting (thinking off where allowed, otherwise low effort), one reply per prompt, no tools. New proteins were released after 2026-08-01, after every model's training cutoff; their sequences or relatives may have been public earlier.

Thinking: the providers return how many thinking tokens a reply used, not the thinking itself. We know whether and how long a model thought, not what it thought.

#### Scoring

Next residue: error of the ψ angle at residue *k*, which places residue *k*+1, median over prompts with a 95% bootstrap interval over proteins; an unreadable reply counts as 180°. Whole chain: lDDT on C-alpha.

Docking: DockQ computed on C-alphas, from the fraction of native contacts kept (C-alphas within 8 Å), the error of B's interface residues and the error of all of B, with A fixed. Acceptable at 0.23 or above. A reply with no readable placement counts as a failure. Replies cut at our output limit were rerun once at the model's maximum output; one still cut at the maximum counts as a failure (one reply in all, Fable at high effort). The two docking solvers (see "The docking task in detail") use the same pairs as the prompts. The symmetry solver places B as a 180° rotation of A about a free axis and, among poses that satisfy the pairs without clashes, picks the one with the most contacts between the chains; on heterodimers it falls back to the contacts solver.

### Next residue

#### Next residue by local structure

Helices are easy: the next ψ is almost always near −45°. The models' lead over the fragment baseline is largest outside them. Median ψ error in degrees, PDB, every structure rotated, 90 proteins; each cut is classed by the backbone angles of the three residues before it (a simple angle rule, not DSSP).

| Local structure | Cuts | Fragment baseline | Fable 5.2 | Opus 5.5 | GPT-6.2 Astra |
| --- | --- | --- | --- | --- | --- |
| Helix | 90 | 4.1 | 2.5 | 3.4 | 4.8 |
| Strand | 67 | 19.3 | 5.6 | 8.5 | 17.1 |
| Other (loops, turns) | 113 | 14.9 | 4.7 | 7.5 | 16.1 |
| All | 270 | 9.3 | 3.8 | 5.7 | 11.8 |

#### Next residue in three formats, all models

Every model in PDB, mmCIF and a coordinate table, with the same rotated coordinates.

**Figure** (`psi`)

ψ error of the next residue when a model continues a protein structure, rotated and shifted at random; the same coordinates written in three texts (one residue's C-alpha above each panel). Dot: median over 270 cuts in 90 proteins; line: 95% interval; gray band: copying the ψ after the most similar known fragments. New proteins only: Fable 5.2 4.4°, baseline 12.1°.

Data:

```json
{"models":[{"lab":"Anthropic","name":"Fable 5.2","var":"fable","tok":{"pdb":[0,0.015],"cif":[0,0.0],"table":[0,0.074]},"est":{"pdb:all":[3.8,3.3,4.5],"pdb:new":[4.4,3.4,5.6],"cif:all":[5.2,4.3,5.9],"cif:new":[6.0,4.8,6.9],"table:all":[12.2,10.0,15.8],"table:new":[13.1,9.4,23.5]},"unparsed":{"pdb":0,"cif":0,"table":0}},{"lab":"Anthropic","name":"Opus 5.5","var":"opus55","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.0]},"est":{"pdb:all":[5.7,4.7,6.9],"pdb:new":[5.9,4.7,7.5],"cif:all":[6.0,4.9,6.8],"cif:new":[6.2,4.9,7.5],"table:all":[63.6,54.2,80.0],"table:new":[56.9,42.5,76.1]},"unparsed":{"pdb":0,"cif":0,"table":0}},{"lab":"Anthropic","name":"Opus 5","var":"opus5","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.0]},"est":{"pdb:all":[10.5,8.9,12.7],"pdb:new":[10.3,7.5,13.9],"cif:all":[7.4,6.8,9.2],"cif:new":[7.4,6.6,9.9],"table:all":[126.8,114.3,145.1],"table:new":[131.7,108.7,154.7]},"unparsed":{"pdb":1,"cif":0,"table":78}},{"lab":"Anthropic","name":"Opus 4.8","var":"opus48","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.0]},"est":{"pdb:all":[14.0,10.6,16.6],"pdb:new":[12.6,8.6,15.8],"cif:all":[12.3,9.5,15.5],"cif:new":[11.6,8.1,17.6],"table:all":[98.5,89.0,110.0],"table:new":[98.2,80.3,116.4]},"unparsed":{"pdb":0,"cif":0,"table":2}},{"lab":"Anthropic","name":"Opus 4.7","var":"opus47","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.0]},"est":{"pdb:all":[13.3,11.3,15.5],"pdb:new":[12.5,9.9,17.8],"cif:all":[10.8,8.5,13.0],"cif:new":[10.8,7.5,15.5],"table:all":[114.1,102.5,125.0],"table:new":[112.5,79.6,128.3]},"unparsed":{"pdb":2,"cif":0,"table":43}},{"lab":"OpenAI","name":"GPT-6.2 Astra","var":"astra","tok":{"pdb":[0,0.259],"cif":[0,0.207],"table":[0,0.23]},"est":{"pdb:all":[11.8,8.2,14.1],"pdb:new":[11.8,6.9,14.7],"cif:all":[10.6,9.1,13.4],"cif:new":[9.2,7.3,14.1],"table:all":[31.2,24.9,40.6],"table:new":[28.3,19.7,39.0]},"unparsed":{"pdb":0,"cif":0,"table":0}},{"lab":"OpenAI","name":"GPT-6.2 Sol","var":"gpt","tok":{"pdb":[0,0.111],"cif":[0,0.133],"table":[0,0.044]},"est":{"pdb:all":[20.3,17.5,23.6],"pdb:new":[21.1,14.4,29.5],"cif:all":[25.8,20.2,34.3],"cif:new":[25.8,16.7,38.1],"table:all":[49.0,39.9,64.3],"table:new":[38.7,27.7,62.4]},"unparsed":{"pdb":0,"cif":2,"table":2}},{"lab":"Google","name":"Gemini 4 Carbon","var":"carbon","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.004]},"est":{"pdb:all":[11.9,9.4,14.2],"pdb:new":[12.8,10.1,16.5],"cif:all":[14.6,12.0,17.0],"cif:new":[13.8,9.9,21.4],"table:all":[43.1,34.3,56.2],"table:new":[50.9,35.9,68.4]},"unparsed":{"pdb":0,"cif":0,"table":0}},{"lab":"Google","name":"Gemini 4 Neon","var":"neon","tok":{"pdb":[4096,1.0],"cif":[3835,1.0],"table":[3112,1.0]},"est":{"pdb:all":[28.2,24.7,33.3],"pdb:new":[27.9,24.7,33.8],"cif:all":[30.4,24.3,35.0],"cif:new":[33.4,27.9,42.5],"table:all":[42.3,38.0,47.1],"table:new":[39.9,33.4,47.1]},"unparsed":{"pdb":0,"cif":0,"table":0}},{"lab":"Meta","name":"Muse Spark 1.3","var":"muse","tok":{"pdb":[2843,1.0],"cif":[2484,1.0],"table":[3850,1.0]},"est":{"pdb:all":[74.4,63.8,85.8],"pdb:new":[77.0,64.0,99.5],"cif:all":[82.5,70.8,95.5],"cif:new":[90.6,72.0,116.5],"table:all":[104.2,91.9,114.7],"table:new":[104.8,89.5,122.4]},"unparsed":{"pdb":1,"cif":1,"table":14}},{"lab":"Open-weight","name":"Kimi K3.1 Pro","var":"kimi","tok":{"pdb":[0,0.0],"cif":[0,0.0],"table":[0,0.0]},"est":{"pdb:all":[84.7,74.8,92.5],"pdb:new":[84.7,71.6,99.9],"cif:all":[77.0,70.2,84.8],"cif:new":[75.4,62.4,87.3],"table:all":[76.9,60.8,87.9],"table:new":[59.0,43.9,84.0]},"unparsed":{"pdb":0,"cif":0,"table":0}}],"baseline":{"all":[9.3,7.5,12.5],"new":[12.1,7.8,17.5]},"n":{"all":90,"new":41},"cuts":{"all":270,"new":123},"snip":{"pdb":[["ATOM 82 CA … ",0],["2.212 18.951 -15.715",1]],"cif":[["ATOM 82 C CA … ",0],["2.212 18.951 -15.715",1]],"table":[["21 T … ",0],["2.21 18.95 -15.71",1]]},"notes":{"pdb":{"cols":[["record",0,6],["atom no.",6,11],["atom",12,16],["residue",17,20],["chain",21,22],["residue no.",22,26],["x",30,38],["y",38,46],["z",46,54],["…",54,78]],"width":78,"example":"2.212"},"cif":{"n":21,"x_at":10,"prefix":"_atom_site.","example":"Cartn_x"},"table":{"example":"2.21"}},"fmts":[["pdb","PDB"],["cif","mmCIF"],["table","Coordinate table"]]}
```

#### Open-weight models, with and without an instruction

Six open-weight models on the next-residue task, with the same instruction as the other models, and as plain continuation of the cut file, as in pretraining. Continuation mostly helps, but none beats the baseline: the best, Qwen 3.8 and DeepSeek V4.1 Flash, reach about 12° in PDB against 9.4°. GLM 5.3, a thinking-only model, often ran out of output with the instruction and was stopped.

**Figure: Continuing the file as in pretraining helps, but no open-weight model beats the baseline · Error in the next residue's ψ angle, PDB, lower is better** (`app_openweight`)

Plain continuation: the cut file alone, continued as plain text, as in pretraining (first 71 proteins). With the instruction: the same instruction every other model gets (all 90 proteins); Fable 5.2 for reference. Median over three cuts per protein with a 95% interval. Dashed: the fragment baseline on each set; faded: not clearly better than it. Arrows: beyond 30°, value given. mmCIF gives the same picture. GLM 5.3 with the instruction was stopped after 5 proteins: a thinking-only model, it used up its 8,000-token output before answering in 24 of 60 replies.

Data:

```json
{"cols":[{"title":"Plain continuation","base":[9.4,7.6,12.7]},{"title":"With the instruction","base":[9.3,7.5,12.5]}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[null,[3.8,3.3,4.6]],"bold":true},{"label":"Qwen 3.8","color":"kimi","vals":[[11.6,9.2,14.7],[16.8,13.4,20.9]]},{"label":"DeepSeek V4.1 Flash","color":"kimi","vals":[[12.5,8.9,15.4],[15.7,12.6,19.6]]},{"label":"MiniMax M3","color":"kimi","vals":[[15.1,11.3,20.4],[37.1,29.4,49.8]]},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[48.7,42.3,55.5],[84.7,74.8,91.7]]},{"label":"GLM 5.3","color":"kimi","vals":[[62.8,45.6,74.8],null]},{"label":"Nemotron 3 Ultra","color":"kimi","vals":[[67.3,55.4,80.2],[71.3,58.1,86.1]]}],"left":150,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

#### The next-residue task in detail

The file holds only the backbone atom lines (N, CA, C and O), with no header or protein name. It stops after residue *k*'s C atom, before its O: that O lies in one plane with the next residue's N and would give the answer away. The model writes residue *k*+1; ψ of residue *k* is computed from the N it writes. Bond lengths and angles are nearly fixed, so ψ is the one real choice in where that N goes. Naming the next amino acid changes Fable's and Opus 5.5's median error by 0.1° and 0.2°.

```
ATOM      1  N   THR A   1      17.047  14.099   3.625 …
ATOM      2  CA  THR A   1      16.967  12.784   4.338 …
ATOM      3  C   THR A   1      15.685  12.755   5.133 …
ATOM      4  O   THR A   1      15.268  13.825   5.594 …
ATOM      5  N   THR A   2      15.115  11.555   5.265 …
ATOM      6  CA  THR A   2      13.856  11.469   6.066 …
ATOM      7  C   THR A   2      14.164  10.785   7.379 …
ATOM      8  O   THR A   2      14.993   9.862   7.443 …
```

```
loop_
_atom_site.group_PDB
_atom_site.id
_atom_site.type_symbol
… (21 columns in all)
ATOM 1 N N . THR A 1 1 ? 17.047 14.099 3.625 …
ATOM 2 C CA . THR A 1 1 ? 16.967 12.784 4.338 …
ATOM 3 C C . THR A 1 1 ? 15.685 12.755 5.133 …
ATOM 4 O O . THR A 1 1 ? 15.268 13.825 5.594 …
ATOM 5 N N . THR A 1 2 ? 15.115 11.555 5.265 …
ATOM 6 C CA . THR A 1 2 ? 13.856 11.469 6.066 …
ATOM 7 C C . THR A 1 2 ? 14.164 10.785 7.379 …
ATOM 8 O O . THR A 1 2 ? 14.993 9.862 7.443 …
```

```
res aa N_x N_y N_z CA_x CA_y CA_z C_x C_y C_z
1 T 17.05 14.10 3.62 16.97 12.78 4.34 15.69 12.76 5.13
2 T 15.12 11.55 5.26 13.86 11.47 6.07 14.16 10.79 7.38
```

The first two residues of crambin (PDB 1CRN), lines cut after the coordinates. PDB and mmCIF write one labeled line per atom, four per residue; mmCIF names its columns once at the top. The table writes one row per residue, with N, CA and C.

The file does not say which amino acid comes next, and it hardly needs to. ψ belongs to residue *k*, whose amino acid is already in the file. The next amino acid matters mainly when it is a proline: in our 300 reference chains, the residue before a proline takes a helical ψ 4% of the time, against 44% overall. Other amino acids shift it far less, and mostly through whether the stretch is a helix or a strand, which the coordinates already show. What the next amino acid does set is that residue's own φ (a glycine's is positive 62% of the time), which we do not score. We reran the PDB cases with the prompt naming it (“then write residue *k*+1, which is GLU”), and gave the fragment baseline the same information: it searches only stretches followed by that amino acid. On the obscure and new proteins, Fable goes from 4.0° to 4.1°, Opus 5.5 from 5.9° to 6.1° and the baseline from 9.4° to 8.9°. No model clearly improves; GPT-6.2 Astra gets worse, from 11.3° to 16.1°.

**Figure: Told the next amino acid, no model clearly improves · Error in the next residue's ψ angle, lower is better** (`app_named`)

The same 243 cuts of the 81 obscure and new proteins, PDB, every structure rotated, with the prompt naming no amino acid and naming the next one (“…then write residue *k*+1, which is GLU”). Median with a 95% interval over proteins. Dashed: the fragment baseline, which in the right panel searches only stretches followed by the named amino acid. Faded: not clearly better than the baseline. Arrows: beyond 30°, value given.

Data:

```json
{"cols":[{"title":"Not told","base":[9.4,7.3,12.7]},{"title":"Told the next amino acid","base":[8.9,6.8,11.0]}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[[4.0,3.3,4.9],[4.1,3.2,4.9]],"bold":true},{"label":"Opus 5.5","color":"opus55","vals":[[5.9,4.6,6.9],[6.1,5.1,7.1]],"bold":true},{"label":"Opus 5","color":"opus5","vals":[[9.9,8.1,12.7],[9.3,8.1,12.6]],"bold":false},{"label":"GPT-6.2 Astra","color":"astra","vals":[[11.3,7.6,13.9],[16.1,12.4,18.4]],"bold":false},{"label":"Gemini 4 Carbon","color":"carbon","vals":[[11.4,8.9,13.8],[12.5,9.7,15.8]],"bold":false},{"label":"Opus 4.7","color":"opus47","vals":[[13.0,10.8,15.6],[14.7,11.6,17.9]],"bold":false},{"label":"Opus 4.8","color":"opus48","vals":[[13.6,10.6,16.4],[14.9,9.9,18.0]],"bold":false},{"label":"DeepSeek V4.1 Flash","color":"kimi","vals":[[15.3,12.4,19.1],[14.4,11.6,17.6]],"bold":false},{"label":"Qwen 3.8","color":"kimi","vals":[[16.7,12.8,20.7],[18.1,14.1,23.9]],"bold":false},{"label":"GPT-6.2 Sol","color":"gpt","vals":[[19.5,16.4,23.6],[21.4,15.4,30.0]],"bold":false},{"label":"Gemini 4 Neon","color":"neon","vals":[[28.3,24.7,33.1],[27.6,23.9,33.9]],"bold":false},{"label":"MiniMax M3","color":"kimi","vals":[[39.4,34.0,55.4],[31.0,26.4,41.4]],"bold":false},{"label":"Nemotron 3 Ultra","color":"kimi","vals":[[69.4,57.6,86.7],[63.0,51.4,77.9]],"bold":false},{"label":"Muse Spark 1.3","color":"muse","vals":[[74.6,64.0,88.9],[83.9,72.7,96.6]],"bold":false},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[82.6,73.3,90.6],[80.9,76.0,89.7]],"bold":false}],"left":150,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

### Rotating the protein

#### Rotating the protein, every number

Every model, 8 times as filed and 8 times rotated, on the same 71 proteins. Gemini 4 Neon's answers to the same file already differ by about 15°, so its small change says little.

**Figure: Fable's answer moves with the protein; open-weight models' answers depend on the frame · Extra spread of ψ when rotated, degrees; near 0, the answer moves with the protein** (`app_equiv_all`)

Next residue, PDB, the first cut of each of 71 proteins, each sent 8 times as filed and rotated at random 8 times (answers rotated back): how much more the 8 answers differ when rotated, median over proteins with a 95% interval. Far from 0, the answer depends on the frame. Rewriting only the text (serial numbers, B-factors) changes this by less than 3° for every model. Gemini 4 Neon's answers to the same file already differ by about 15°; Muse Spark 1.3, whose answers differ by about 96°, is left out. Arrows: beyond 30°, value given.

Data:

```json
{"cols":[{"title":"Extra spread when rotated"}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[[0.3,-0.1,0.7]],"bold":true},{"label":"Gemini 4 Neon","color":"neon","vals":[[1.0,-0.1,5.9]],"bold":false},{"label":"Opus 5.5","color":"opus55","vals":[[1.2,0.0,1.9]],"bold":true},{"label":"Opus 5","color":"opus5","vals":[[1.7,1.1,2.8]],"bold":false},{"label":"GPT-6.2 Astra","color":"astra","vals":[[1.8,0.8,2.5]],"bold":false},{"label":"GPT-6.2 Sol","color":"gpt","vals":[[3.6,1.4,5.9]],"bold":false},{"label":"Opus 4.8","color":"opus48","vals":[[4.5,3.2,6.0]],"bold":false},{"label":"Opus 4.7","color":"opus47","vals":[[6.4,4.7,8.9]],"bold":false},{"label":"Gemini 4 Carbon","color":"carbon","vals":[[7.4,4.3,11.6]],"bold":false},{"label":"DeepSeek V4.1 Flash","color":"kimi","vals":[[12.7,7.3,18.4]],"bold":false},{"label":"Qwen 3.8","color":"kimi","vals":[[16.6,14.5,21.4]],"bold":false},{"label":"MiniMax M3","color":"kimi","vals":[[23.7,19.6,30.3]],"bold":false},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[62.9,58.1,74.0]],"bold":false},{"label":"Nemotron 3 Ultra","color":"kimi","vals":[[77.4,69.3,88.1]],"bold":false}],"left":150,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

**Figure: In the same order, the error mostly rises with the extra spread · Error in the next residue's ψ angle, files as filed, lower is better** (`app_equiv_err`)

The same 71 proteins and answers as the extra spread, the files as filed; rows in that figure's order. Median over proteins with a 95% interval. Arrows: beyond 30°, value given.

Data:

```json
{"cols":[{"title":"Next-residue error"}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[[3.5,3.0,5.4]],"bold":true},{"label":"Gemini 4 Neon","color":"neon","vals":[[21.4,17.1,31.3]],"bold":false},{"label":"Opus 5.5","color":"opus55","vals":[[6.8,5.1,7.9]],"bold":true},{"label":"Opus 5","color":"opus5","vals":[[9.4,7.4,12.8]],"bold":false},{"label":"GPT-6.2 Astra","color":"astra","vals":[[10.7,7.5,14.2]],"bold":false},{"label":"GPT-6.2 Sol","color":"gpt","vals":[[25.6,16.1,33.5]],"bold":false},{"label":"Opus 4.8","color":"opus48","vals":[[12.7,9.4,15.2]],"bold":false},{"label":"Opus 4.7","color":"opus47","vals":[[16.0,10.6,21.0]],"bold":false},{"label":"Gemini 4 Carbon","color":"carbon","vals":[[10.4,8.2,15.5]],"bold":false},{"label":"DeepSeek V4.1 Flash","color":"kimi","vals":[[17.9,10.2,26.8]],"bold":false},{"label":"Qwen 3.8","color":"kimi","vals":[[18.9,12.1,30.1]],"bold":false},{"label":"MiniMax M3","color":"kimi","vals":[[27.7,20.9,38.6]],"bold":false},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[70.0,51.5,93.3]],"bold":false},{"label":"Nemotron 3 Ultra","color":"kimi","vals":[[65.7,49.9,89.1]],"bold":false}],"left":150,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

Every model, as filed and rotated, on the same 71 proteins: no model does clearly better on the file as filed.

**Figure: Same proteins, same PDB format · Error in the next residue's ψ angle, lower is better** (`asfiled`)

The same 71 proteins and cuts, as filed in the PDB and rotated and shifted at random. If a model had memorized the files, the as-filed panel would be better. Dashed: the fragment baseline; faded: not clearly better than it. Arrows: beyond 30°, value given.

Data:

```json
{"cols":[{"title":"As filed","base":[9.4,7.6,12.8]},{"title":"Rotated at random","base":[9.4,7.6,12.8]}],"rows":[{"label":"Fable 5.2","color":"fable","vals":[[3.8,3.1,4.5],[3.8,3.2,4.8]],"bold":true},{"label":"Opus 5.5","color":"opus55","vals":[[6.7,5.8,7.9],[6.1,4.8,7.2]],"bold":true},{"label":"Opus 5","color":"opus5","vals":[[11.2,9.1,13.0],[10.8,9.1,13.6]]},{"label":"Gemini 4 Carbon","color":"carbon","vals":[[12.4,11.0,15.7],[11.8,9.6,14.4]]},{"label":"GPT-6.2 Astra","color":"astra","vals":[[11.3,8.3,13.8],[12.9,9.0,16.1]]},{"label":"Opus 4.7","color":"opus47","vals":[[13.8,11.5,15.4],[13.5,11.2,15.6]]},{"label":"Opus 4.8","color":"opus48","vals":[[13.1,10.6,16.9],[14.6,11.1,18.0]]},{"label":"GPT-6.2 Sol","color":"gpt","vals":[[24.1,17.3,29.8],[20.3,17.8,23.6]]},{"label":"Gemini 4 Neon","color":"neon","vals":[[28.5,23.8,30.6],[28.2,23.3,33.3]]},{"label":"Muse Spark 1.3","color":"muse","vals":[[73.7,62.8,94.6],[76.7,65.2,87.2]]},{"label":"Kimi K3.1 Pro","color":"kimi","vals":[[67.8,54.8,85.7],[84.7,75.1,91.9]]}],"left":130,"rowh":26,"xmax":30,"ticks":[0,5,10,15,20,25,30]}
```

One protein's 8 answers in each condition, and every summary with its interval, for both models.

**Figure**

Each of 71 proteins was sent 8 times as filed and 8 times rotated at random; the model wrote the next residue, and we compare its angle ψ (rotated answers rotated back). Rotating the protein changes the answer no more than asking again.

|  | Fable 5.2 | Opus 5.5 |
| --- | --- | --- |
| How much the 8 answers differ (median over proteins) |
| same file, asked 8 times | 2.7° [1.7°, 3.3°] | 3.5° [3.0°, 4.5°] |
| rotated at random, 8 times | 2.6° [2.2°, 3.2°] | 5.2° [4.2°, 6.3°] |
| same geometry, file text changed (serial numbers, B-factors) | 3.0° [2.4°, 4.2°] | 4.9° [3.8°, 5.5°] |
| Change per protein (median) |
| rotated − same file | +0.3° [−0.2°, +0.7°] | +1.2° [0.0°, +1.9°] |
| text changed − same file | +0.6° [+0.1°, +0.9°] | +1.0° [+0.1°, +1.2°] |
| Error of ψ (median over proteins) |
| one answer | 3.5° [3.0°, 5.4°] | 6.8° [5.1°, 7.8°] |
| average of the 8 answers | 3.4° [2.8°, 4.5°] | 5.6° [4.1°, 7.1°] |
| one answer − average, per protein | +0.1° [0.0°, +0.3°] | +0.4° [+0.2°, +0.9°] |

### Whole chains

#### Continuing for 30 amino acids

Between one amino acid and a whole chain, we gave models the first 20 residues and asked for the next 30, then counted how many in a row stay within 2 Å of the truth. Over this longer stretch Fable stays on track longest in mmCIF, about 10 residues on average (14 on well-known proteins, 7 on new ones), although for a single residue PDB and mmCIF are close; in PDB both Claude models manage about 5; in a coordinate table every model drifts at once. The groups are small (9 well-known, 20 obscure, 22 new proteins).

**Figure** (`app_continue`)

Given the first 20 residues of a backbone, rotated at random, and asked for the next 30: how many residues in a row from the cut keep their C-alpha within 2 Å of the truth. Dot: mean over 51 proteins, one reply each; line: 95% interval; an arrow, an interval that runs past 15. * GPT-6.2 Sol declined the plain prompt (with it, 0.1 residues or fewer on average); its row uses a prompt asking for a best guess.

Data:

```json
{"conds":[["file_pdb:moved","PDB"],["file_cif:moved","mmCIF"],["table:moved","Coordinate table"]],"scopes":[["all","all",51],["famous","well-known",9],["old","obscure",20],["recent","new",22]],"plain_gpt":{"file_pdb:moved":0.0,"file_cif:moved":0.0,"table:moved":0.058823529411764705},"models":[{"name":"Fable 5.2","var":"fable","est":{"file_pdb:moved|all":[4.9,3.4,6.7,2.0],"file_pdb:moved|famous":[3.1,0.7,6.2,1.0],"file_pdb:moved|old":[6.3,4.0,9.1,4.5],"file_pdb:moved|recent":[4.3,2.1,6.9,1.5],"file_cif:moved|all":[9.5,7.2,11.8,8.0],"file_cif:moved|famous":[14.2,6.1,22.6,16.0],"file_cif:moved|old":[10.3,8.0,12.7,9.5],"file_cif:moved|recent":[6.9,4.0,10.1,4.5],"table:moved|all":[1.9,1.3,2.6,1.0],"table:moved|famous":[1.0,0.1,2.3,0.0],"table:moved|old":[2.0,1.0,3.2,1.0],"table:moved|recent":[2.2,1.2,3.4,1.0]}},{"name":"Opus 5.5","var":"opus55","est":{"file_pdb:moved|all":[5.4,4.4,6.5,5.0],"file_pdb:moved|famous":[7.2,4.7,9.9,8.0],"file_pdb:moved|old":[6.0,4.5,7.6,5.5],"file_pdb:moved|recent":[4.2,2.9,5.7,2.5],"file_cif:moved|all":[5.5,4.2,6.8,5.0],"file_cif:moved|famous":[9.0,5.4,14.1,7.0],"file_cif:moved|old":[6.2,4.7,7.8,6.5],"file_cif:moved|recent":[3.3,2.2,4.6,2.0],"table:moved|all":[1.6,1.2,2.2,1.0],"table:moved|famous":[0.6,0.2,0.9,1.0],"table:moved|old":[1.8,1.1,2.8,1.0],"table:moved|recent":[2.0,1.3,2.8,1.0]}},{"name":"GPT-6.2 Sol*","var":"gpt","est":{"file_pdb:moved|all":[1.4,1.0,1.9,1.0],"file_pdb:moved|famous":[0.6,0.1,1.0,0.0],"file_pdb:moved|old":[2.0,1.1,3.1,1.0],"file_pdb:moved|recent":[1.2,0.7,1.7,1.0],"file_cif:moved|all":[1.0,0.6,1.6,0.0],"file_cif:moved|famous":[0.4,0.1,0.8,0.0],"file_cif:moved|old":[1.0,0.1,2.1,0.0],"file_cif:moved|recent":[1.3,0.6,2.0,1.0],"table:moved|all":[1.0,0.7,1.4,1.0],"table:moved|famous":[0.7,0.3,1.0,1.0],"table:moved|old":[1.0,0.7,1.4,1.0],"table:moved|recent":[1.2,0.7,1.8,1.0]}},{"name":"Gemini 4 Carbon","var":"carbon","est":{"file_pdb:moved|all":[2.1,1.5,2.7,1.0],"file_pdb:moved|famous":[1.6,0.4,3.2,1.0],"file_pdb:moved|old":[2.3,1.6,3.1,1.0],"file_pdb:moved|recent":[2.2,1.3,3.3,1.0],"file_cif:moved|all":[2.3,1.7,2.9,1.0],"file_cif:moved|famous":[1.0,0.7,1.3,1.0],"file_cif:moved|old":[2.9,1.9,3.9,2.0],"file_cif:moved|recent":[2.2,1.4,3.1,1.0],"table:moved|all":[1.0,0.8,1.3,1.0],"table:moved|famous":[0.7,0.3,1.0,1.0],"table:moved|old":[1.2,0.8,1.7,1.0],"table:moved|recent":[1.0,0.6,1.3,1.0]}},{"name":"Muse Spark 1.3","var":"muse","est":{"file_pdb:moved|all":[0.4,0.2,0.6,0.0],"file_pdb:moved|famous":[0.3,0.0,0.8,0.0],"file_pdb:moved|old":[0.2,0.1,0.5,0.0],"file_pdb:moved|recent":[0.5,0.3,0.9,0.0],"file_cif:moved|all":[0.4,0.2,0.5,0.0],"file_cif:moved|famous":[0.4,0.1,0.8,0.0],"file_cif:moved|old":[0.3,0.1,0.6,0.0],"file_cif:moved|recent":[0.4,0.1,0.6,0.0],"table:moved|all":[0.4,0.2,0.6,0.0],"table:moved|famous":[0.3,0.0,0.7,0.0],"table:moved|old":[0.6,0.2,1.1,0.0],"table:moved|recent":[0.3,0.1,0.6,0.0]}}]}
```

### Thinking

#### Reasoning effort and a hint

Docking at low, medium and high effort, answering with *R* and *t*, and one condition at low effort with a sentence asking the model to use what it knows about such complexes. The same settings on the next-residue task go the other way.

On the next-residue task, Opus 5.5's replies stay about 200 tokens long at every setting, yet its error rises from 5.9° to 13.4° at high effort, so for Opus the setting changes how it answers, not only how long it thinks. Fable's median reply barely lengthens at medium effort either, but only because it thinks on 57 of the 123 cases; on those its error rises from 3.9° to 23.0°.

**Figure** (`effort`)

The same three models at low, medium and high reasoning effort. Next residue: write residue *k*+1 given the chain up to *k*; median ψ error over 123 cases on new proteins, axis flipped so that up is better; dashed: the fragment baseline. Docking: put chain B back onto chain A, given one or four true contacts, answering with the rigid move (*R*, *t*); 44 new dimers per point, acceptable = DockQ ≥ 0.23; gray band: a solver that uses only the contacts. Replies cut at our output limit were rerun at the model's maximum.

| Docking, 44 new dimers, % acceptable (DockQ ≥ 0.23), median reply length in tokens |
| --- | --- | --- | --- | --- | --- |
|  | contacts | low | low + hint | medium | high |
| Fable 5.2 | 1 | 7% 3/44 · 958 tok | 9% 4/44 · 1.5k tok | 14% 6/44 · 3.3k tok | 43% 19/44 · 20k tok |
|  | 4 | 89% 39/44 · 2.9k tok | – | 89% 39/44 · 4.2k tok | 93% 41/44 · 23k tok |
| Opus 5.5 | 1 | 7% 3/44 · 728 tok | 2% 1/44 · 1.1k tok | 25% 11/44 · 6.0k tok | 30% 13/44 · 9.2k tok |
|  | 4 | 25% 11/44 · 1.1k tok | – | 82% 36/44 · 6.9k tok | 93% 41/44 · 15k tok |
| GPT-6.2 Sol | 1 | 14% 6/44 · 784 tok | 23% 10/44 · 861 tok | 25% 11/44 · 4.6k tok | 39% 17/44 · 11k tok |
|  | 4 | 84% 37/44 · 821 tok | – | 91% 40/44 · 5.6k tok | 93% 41/44 · 12k tok |
| Solver (contacts only) | 1 | 6% |
|  | 4 | 90% |
| Next residue, 123 cases on new proteins, median ψ error, median reply length in tokens |
|  |  | low |  | medium | high |
| Fable 5.2 |  | 4.4° 200 tok |  | 7.7° 207 tok | 37.5° 1.5k tok |
| Opus 5.5 |  | 5.9° 201 tok |  | 6.6° 201 tok | 13.4° 202 tok |
| GPT-6.2 Sol |  | 21.1° 198 tok |  | 12.5° 1.2k tok | 11.1° 4.4k tok |
| Fragment baseline |  | 12.1° |

Data:

```json
{"dock":{"hints":[1,4],"rows":[{"label":"Fable 5.2","key":"fable","cells":[[{"pct":6.818,"ok":3,"n":44,"tok":958,"cut":0},{"pct":13.636,"ok":6,"n":44,"tok":3315,"cut":0},{"pct":43.182,"ok":19,"n":44,"tok":20218,"cut":0}],[{"pct":88.636,"ok":39,"n":44,"tok":2870,"cut":0},{"pct":88.636,"ok":39,"n":44,"tok":4178,"cut":0},{"pct":93.182,"ok":41,"n":44,"tok":23004,"cut":1}]]},{"label":"Opus 5.5","key":"opus55","cells":[[{"pct":6.818,"ok":3,"n":44,"tok":728,"cut":0},{"pct":25.0,"ok":11,"n":44,"tok":6046,"cut":0},{"pct":29.545,"ok":13,"n":44,"tok":9213,"cut":0}],[{"pct":25.0,"ok":11,"n":44,"tok":1119,"cut":0},{"pct":81.818,"ok":36,"n":44,"tok":6905,"cut":0},{"pct":93.182,"ok":41,"n":44,"tok":15285,"cut":0}]]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[[{"pct":13.636,"ok":6,"n":44,"tok":784,"cut":0},{"pct":25.0,"ok":11,"n":44,"tok":4570,"cut":0},{"pct":38.636,"ok":17,"n":44,"tok":11297,"cut":0}],[{"pct":84.091,"ok":37,"n":44,"tok":821,"cut":0},{"pct":90.909,"ok":40,"n":44,"tok":5583,"cut":0},{"pct":93.182,"ok":41,"n":44,"tok":12239,"cut":0}]]}],"solver":{"n":44,"pct":[6.269,89.511]},"hint":[[{"pct":9.091,"ok":4,"n":44,"tok":1466,"cut":0},null],[{"pct":2.273,"ok":1,"n":44,"tok":1051,"cut":0},null],[{"pct":22.727,"ok":10,"n":44,"tok":861,"cut":0},null]]},"next":{"rows":[{"label":"Fable 5.2","key":"fable","cells":[{"median":4.362,"n":123,"unparsed":0,"tok":200},{"median":7.719,"n":123,"unparsed":0,"tok":207},{"median":37.482,"n":123,"unparsed":0,"tok":1521}]},{"label":"Opus 5.5","key":"opus55","cells":[{"median":5.899,"n":123,"unparsed":0,"tok":201},{"median":6.64,"n":123,"unparsed":0,"tok":201},{"median":13.394,"n":123,"unparsed":0,"tok":202}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"median":21.127,"n":123,"unparsed":0,"tok":198},{"median":12.451,"n":123,"unparsed":0,"tok":1152},{"median":11.108,"n":123,"unparsed":0,"tok":4355}]}],"baseline":12.14}}
```

Remembered complexes behave differently. With no contacts, Fable places half of 20 well-known complexes. Given one contact pair at low effort it places fewer: it works with the pair and guesses the rest. Reminded to use what it knows, it gets back to half; at medium and high effort it does better than with no contacts (11 and 13 of 20). Twenty complexes per point; read it as a case study.

**Figure** (`effort_onecontact`)

Fable 5.2 docks chain B back onto chain A for 20 well-known complexes, answering with the rigid move (*R*, *t*). With no contacts it recalls many of them. Given one true contact at low effort, it places B to satisfy that contact and guesses the orientation. A sentence asking it to use what it knows about the complex (hint), or more reasoning effort, brings the recalled pose back. Acceptable: DockQ ≥ 0.23.

|  | 0 contacts
low | 1 contact
low | 1 contact
low + hint | 1 contact
medium | 1 contact
high |
| --- | --- | --- | --- | --- | --- |
| Fable 5.2 | 50% 10/20 · 2.1k tok | 25% 5/20 · 1.2k tok | 50% 10/20 · 2.2k tok | 55% 11/20 · 1.8k tok | 65% 13/20 · 19k tok |
| Opus 5.5 | 5% 1/20 · 570 tok | 15% 3/20 · 815 tok | 20% 4/20 · 953 tok | 40% 8/20 · 5.8k tok | 65% 13/20 · 8.9k tok |
| GPT-6.2 Sol | 5% 1/20 · 665 tok | 10% 2/20 · 403 tok | 5% 1/20 · 571 tok | 50% 10/20 · 4.3k tok | 55% 11/20 · 10k tok |

Data:

```json
{"conds":[{"h":0,"c":"low"},{"h":1,"c":"low"},{"h":1,"c":"low+hint"},{"h":1,"c":"medium"},{"h":1,"c":"high"}],"rows":[{"label":"Fable 5.2","key":"fable","cells":[{"pct":50.0,"ok":10,"n":20,"tok":2053,"cut":0},{"pct":25.0,"ok":5,"n":20,"tok":1212,"cut":0},{"pct":50.0,"ok":10,"n":20,"tok":2223,"cut":0},{"pct":55.0,"ok":11,"n":20,"tok":1821,"cut":0},{"pct":65.0,"ok":13,"n":20,"tok":19220,"cut":0}]},{"label":"Opus 5.5","key":"opus55","cells":[{"pct":5.0,"ok":1,"n":20,"tok":570,"cut":0},{"pct":15.0,"ok":3,"n":20,"tok":815,"cut":0},{"pct":20.0,"ok":4,"n":20,"tok":953,"cut":0},{"pct":40.0,"ok":8,"n":20,"tok":5761,"cut":0},{"pct":65.0,"ok":13,"n":20,"tok":8936,"cut":0}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"pct":5.0,"ok":1,"n":20,"tok":665,"cut":0},{"pct":10.0,"ok":2,"n":20,"tok":403,"cut":0},{"pct":5.0,"ok":1,"n":20,"tok":571,"cut":0},{"pct":50.0,"ok":10,"n":20,"tok":4273,"cut":0},{"pct":55.0,"ok":11,"n":20,"tok":10206,"cut":0}]}]}
```

### Docking

#### Docking with no contacts

With no contacts, only complexes the model has seen are put back: Fable places 10 of 20 well-known complexes and none of the 44 new ones.

**Figure: With no contacts, only remembered complexes are put back** (`dock_blind`)

Share of complexes where the model put chain B back acceptably (DockQ ≥ 0.23), answering with the rigid move (*R*, *t*). Well-known: 20 complexes from before every model's cutoff. New: 44 released after it. The number above each bar is how many complexes were put back.

Data:

```json
{"sets":["Well-known","New, after every cutoff"],"rows":[{"label":"Fable 5.2","color":"fable","cells":[[10,20],[0,44]]},{"label":"GPT-6.2 Astra","color":"astra","cells":[[5,20],[1,44]]},{"label":"GPT-6.2 Sol","color":"gpt","cells":[[1,20],[1,44]]},{"label":"Muse Spark 1.3","color":"muse","cells":[[1,20],[0,44]]},{"label":"Opus 5.5","color":"opus55","cells":[[1,20],[0,44]]}]}
```

#### Docking by set, contacts and reasoning effort

All docking results with the answer given as *R*, *t*, for the well-known, obscure and new sets, at low and high effort, against both solvers.

**Figure** (`dock_main`)

Chain B is moved away from chain A; the model answers with the rigid move (a rotation R and a shift t) that puts B back. Acceptable: DockQ ≥ 0.23. Well-known and obscure complexes are older; the 44 new dimers were released after every model's cutoff (n = 20, 20, 44; in well-known and obscure one complex is 5 points). Gray marks: a solver that only satisfies the given contacts without clashes, and one that also assumes a homodimer is exactly 2-fold symmetric (40 of the 44 new dimers are homodimers, 30 of them natively 2-fold), which pins the pose from a single contact. A reply cut off at our token limit was rerun at the model's maximum; still cut counts as a failure.

|  | well-known (n = 20) | obscure (n = 20) | new (n = 44) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| contacts | 0 | 1 | 4 | 0 | 1 | 4 | 0 | 1 | 4 |
| ● Fable 5.2 |
| low effort | 50% 10/20 | 25% 5/20 | 100% 20/20 | 0% 0/20 | 10% 2/20 | 85% 17/20 | 0% 0/44 | 7% 3/44 | 89% 39/44 |
| low + hint effort | 60% 12/20 | 50% 10/20 | – | 0% 0/20 | 5% 1/20 | – | 0% 0/44 | 9% 4/44 | – |
| medium effort | – | 55% 11/20 | 95% 19/20 | – | 5% 1/20 | 90% 18/20 | – | 14% 6/44 | 89% 39/44 |
| high effort | – | 65% 13/20 | 95% 19/20 | – | 40% 8/20 | 100% 20/20 | – | 43% 19/44 | 93% 41/44 |
| ● Opus 5.5 |
| low effort | 5% 1/20 | 15% 3/20 | 20% 4/20 | 5% 1/20 | 5% 1/20 | 20% 4/20 | 0% 0/44 | 7% 3/44 | 25% 11/44 |
| low + hint effort | 15% 3/20 | 20% 4/20 | – | 0% 0/20 | 5% 1/20 | – | 2% 1/44 | 2% 1/44 | – |
| medium effort | – | 40% 8/20 | 95% 19/20 | – | 15% 3/20 | 80% 16/20 | – | 25% 11/44 | 82% 36/44 |
| high effort | – | 65% 13/20 | 95% 19/20 | – | 20% 4/20 | 95% 19/20 | – | 30% 13/44 | 93% 41/44 |
| ● GPT-6.2 Sol |
| low effort | 5% 1/20 | 10% 2/20 | 90% 18/20 | 10% 2/20 | 25% 5/20 | 95% 19/20 | 2% 1/44 | 14% 6/44 | 84% 37/44 |
| low + hint effort | 15% 3/20 | 5% 1/20 | – | 5% 1/20 | 30% 6/20 | – | 0% 0/44 | 23% 10/44 | – |
| medium effort | – | 50% 10/20 | 100% 20/20 | – | 60% 12/20 | 95% 19/20 | – | 25% 11/44 | 91% 40/44 |
| high effort | – | 55% 11/20 | 95% 19/20 | – | 20% 4/20 | 95% 19/20 | – | 39% 17/44 | 93% 41/44 |
| Solvers (mean share acceptable) |
| contacts only | – | 7% | 92% | – | 7% | 93% | – | 6% | 90% |
| contacts + symmetry | – | 13% | 78% | – | 30% | 90% | – | 32% | 82% |

Data:

```json
{"hints":[0,1,4],"tiers":[{"key":"famous","label":"well-known","n":20,"homo":10,"c2":6,"co":[null,6.503,92.128],"sym":[null,13.281,77.735],"models":[{"label":"Fable 5.2","key":"fable","cells":{"low":[{"pct":50.0,"ok":10},{"pct":25.0,"ok":5},{"pct":100.0,"ok":20}],"low+hint":[{"pct":60.0,"ok":12},{"pct":50.0,"ok":10},null],"medium":[null,{"pct":55.0,"ok":11},{"pct":95.0,"ok":19}],"high":[null,{"pct":65.0,"ok":13},{"pct":95.0,"ok":19}]}},{"label":"Opus 5.5","key":"opus55","cells":{"low":[{"pct":5.0,"ok":1},{"pct":15.0,"ok":3},{"pct":20.0,"ok":4}],"low+hint":[{"pct":15.0,"ok":3},{"pct":20.0,"ok":4},null],"medium":[null,{"pct":40.0,"ok":8},{"pct":95.0,"ok":19}],"high":[null,{"pct":65.0,"ok":13},{"pct":95.0,"ok":19}]}},{"label":"GPT-6.2 Sol","key":"gpt","cells":{"low":[{"pct":5.0,"ok":1},{"pct":10.0,"ok":2},{"pct":90.0,"ok":18}],"low+hint":[{"pct":15.0,"ok":3},{"pct":5.0,"ok":1},null],"medium":[null,{"pct":50.0,"ok":10},{"pct":100.0,"ok":20}],"high":[null,{"pct":55.0,"ok":11},{"pct":95.0,"ok":19}]}}]},{"key":"obscure","label":"obscure","n":20,"homo":20,"c2":15,"co":[null,7.189,92.558],"sym":[null,30.0,90.0],"models":[{"label":"Fable 5.2","key":"fable","cells":{"low":[{"pct":0.0,"ok":0},{"pct":10.0,"ok":2},{"pct":85.0,"ok":17}],"low+hint":[{"pct":0.0,"ok":0},{"pct":5.0,"ok":1},null],"medium":[null,{"pct":5.0,"ok":1},{"pct":90.0,"ok":18}],"high":[null,{"pct":40.0,"ok":8},{"pct":100.0,"ok":20}]}},{"label":"Opus 5.5","key":"opus55","cells":{"low":[{"pct":5.0,"ok":1},{"pct":5.0,"ok":1},{"pct":20.0,"ok":4}],"low+hint":[{"pct":0.0,"ok":0},{"pct":5.0,"ok":1},null],"medium":[null,{"pct":15.0,"ok":3},{"pct":80.0,"ok":16}],"high":[null,{"pct":20.0,"ok":4},{"pct":95.0,"ok":19}]}},{"label":"GPT-6.2 Sol","key":"gpt","cells":{"low":[{"pct":10.0,"ok":2},{"pct":25.0,"ok":5},{"pct":95.0,"ok":19}],"low+hint":[{"pct":5.0,"ok":1},{"pct":30.0,"ok":6},null],"medium":[null,{"pct":60.0,"ok":12},{"pct":95.0,"ok":19}],"high":[null,{"pct":20.0,"ok":4},{"pct":95.0,"ok":19}]}}]},{"key":"new","label":"new","n":44,"homo":40,"c2":30,"co":[null,6.269,89.511],"sym":[null,31.986,81.736],"models":[{"label":"Fable 5.2","key":"fable","cells":{"low":[{"pct":0.0,"ok":0},{"pct":6.818,"ok":3},{"pct":88.636,"ok":39}],"low+hint":[{"pct":0.0,"ok":0},{"pct":9.091,"ok":4},null],"medium":[null,{"pct":13.636,"ok":6},{"pct":88.636,"ok":39}],"high":[null,{"pct":43.182,"ok":19},{"pct":93.182,"ok":41}]}},{"label":"Opus 5.5","key":"opus55","cells":{"low":[{"pct":0.0,"ok":0},{"pct":6.818,"ok":3},{"pct":25.0,"ok":11}],"low+hint":[{"pct":2.273,"ok":1},{"pct":2.273,"ok":1},null],"medium":[null,{"pct":25.0,"ok":11},{"pct":81.818,"ok":36}],"high":[null,{"pct":29.545,"ok":13},{"pct":93.182,"ok":41}]}},{"label":"GPT-6.2 Sol","key":"gpt","cells":{"low":[{"pct":2.273,"ok":1},{"pct":13.636,"ok":6},{"pct":84.091,"ok":37}],"low+hint":[{"pct":0.0,"ok":0},{"pct":22.727,"ok":10},null],"medium":[null,{"pct":25.0,"ok":11},{"pct":90.909,"ok":40}],"high":[null,{"pct":38.636,"ok":17},{"pct":93.182,"ok":41}]}}]}]}
```

#### Every answer form

With four pairs on the 44 new dimers, any answer that gives only where B goes works for the GPT models; for Fable every form works. USD (Pixar's Universal Scene Description) and Blender's Python scene format are scene formats in the syntax of those programs.

**Figure** (`app_formats`)

Share of placements acceptable (DockQ ≥ 0.23) on 44 dimers released after the cutoff, with four contacts given, by what the model is asked to write. The scene holds C-alpha only (CA) or the full backbone (bb), the same atoms as PDB. A reply with no readable placement counts as a failure.

|  |  |  | give only where chain B goes |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | rewrite as PDBPDB |  | R, tR, t | scene, C‑alphascene CA | scene, backbonescene bb | USDUSD | BlenderBlender |
| Fable 5.2 | 89% |  | 89% | 91% | 82% | 84% | 82% |
| GPT-6.2 Astra | 45% |  | 93% | 89% | 89% | 84% | 86% |
| GPT-6.2 Sol | 30% |  | 84% | 82% | 82% | 73% | 66% |
| Muse Spark 1.3 | 55% |  | 77% | 68% | 36% | 36% | 30% |
| Opus 5.5 | 45% |  | 25% | 50% | 39% | 20% | 25% |

Data:

```json
{"forms":["pdb","rt","scene","scene_bb","usd","blender"],"rows":[{"label":"Fable 5.2","key":"fable","cells":[{"ok":39,"n":44},{"ok":39,"n":44},{"ok":40,"n":44},{"ok":36,"n":44},{"ok":37,"n":44},{"ok":36,"n":44}]},{"label":"GPT-6.2 Astra","key":"astra","cells":[{"ok":20,"n":44},{"ok":41,"n":44},{"ok":39,"n":44},{"ok":39,"n":44},{"ok":37,"n":44},{"ok":38,"n":44}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"ok":13,"n":44},{"ok":37,"n":44},{"ok":36,"n":44},{"ok":36,"n":44},{"ok":32,"n":44},{"ok":29,"n":44}]},{"label":"Muse Spark 1.3","key":"muse","cells":[{"ok":24,"n":44},{"ok":34,"n":44},{"ok":30,"n":44},{"ok":16,"n":44},{"ok":16,"n":44},{"ok":13,"n":44}]},{"label":"Opus 5.5","key":"opus55","cells":[{"ok":20,"n":44},{"ok":11,"n":44},{"ok":22,"n":44},{"ok":17,"n":44},{"ok":9,"n":44},{"ok":11,"n":44}]}],"solver":89.511}
```

#### Open-weight models, docking

The five open-weight models on the 44 new dimers, given four contact pairs, with chain B rewritten in PDB, edited in a scene, or answered as the rigid move (*R*, *t*); and the rigid move with no contacts. A reply cut at our 32,000-token limit was rerun once at the largest output the route allows (262,144 tokens); one still cut counts as a failure.

Qwen 3.8, MiniMax M3 and Nemotron 3 Ultra answer nearly every prompt in a form we can read, and place almost no chain: given the contacts, they do not solve the geometry. DeepSeek V4.1 Flash does. It places 20 chains in PDB, as many as GPT-6.2 Astra, and 18 with the rigid move. Even at its lowest setting it works the problem out in its reply, and 31 of its 176 replies repeat the same lines until they reach the largest output allowed. Kimi K3.1 Pro often writes no chain B in PDB (18 of 44 read). With no contacts, no open-weight model places more than one chain.

| Placed acceptably, of 44 (replies read) | Rewrite B in PDB | Edit B in a scene | Rigid move (R, t) | Rigid move, no contacts |
| --- | --- | --- | --- | --- |
| DeepSeek V4.1 Flash | 20 (28 read) | 6 (37 read) | 18 (38 read) | 1 (38 read) |
| Qwen 3.8 | 0 (44 read) | 2 (44 read) | 2 (44 read) | 0 (41 read) |
| MiniMax M3 | 0 (42 read) | 1 (44 read) | 0 (43 read) | 0 (44 read) |
| Kimi K3.1 Pro | 3 (18 read) | 2 (44 read) | 0 (44 read) | 0 (44 read) |
| Nemotron 3 Ultra | 1 (35 read) | 2 (44 read) | 0 (44 read) | 0 (44 read) |
| GPT-6.2 Astra | 20 (25 read) | 39 (44 read) | 41 (44 read) | 1 (44 read) |
| Fable 5.2 | 39 (44 read) | 36 (44 read) | 39 (44 read) | 0 (44 read) |

#### Replies we could not read

We read each answer as asked and count a reply as a failure if the answer is not there in the requested form. We do accept the requested line wrapped in markdown, preceded by a label, written with a typographic minus, or with the PDB columns shifted by a space. We never take numbers from a model's thinking. After rerunning cut replies at each model's maximum, almost all unread replies are GPT models declining to rewrite chain B as PDB. Opus 5 refused two next-residue prompts; Opus 5 and Opus 4.7 often wrote the next row of a coordinate table with only N, or N and CA. Instead of the PDB records we asked for, Astra often writes code that would compute them, reaching for a tool we did not give; we do not run model-written code, so these count as failures.

**Figure** (`app_unread`)

Share of the 176 placements per model (44 dimers released after the cutoff; 0, 1, 2 or 4 contacts) from which no placement could be read, split by what the reply wrote instead of chain B's records. Right: the same share when the model answers with the rigid move R, t, or as a scene with C-alpha only (CA) or the full backbone (bb). No unread reply was cut off at the output limit.

Data:

```json
{"classes":["cut","formula","few","none"],"rows":[{"label":"Fable 5.2","key":"fable","n":176,"pdb":{"cut":0,"formula":0,"few":0,"none":0},"other":{"rt":{"k":0,"n":176},"scene":{"k":0,"n":176},"scene_bb":{"k":0,"n":176}}},{"label":"GPT-6.2 Astra","key":"astra","n":176,"pdb":{"cut":0,"formula":34,"few":0,"none":0},"other":{"rt":{"k":0,"n":176},"scene":{"k":0,"n":176},"scene_bb":{"k":0,"n":176}}},{"label":"GPT-6.2 Sol","key":"gpt","n":176,"pdb":{"cut":0,"formula":25,"few":15,"none":21},"other":{"rt":{"k":1,"n":176},"scene":{"k":0,"n":176},"scene_bb":{"k":0,"n":176}}},{"label":"Muse Spark 1.3","key":"muse","n":176,"pdb":{"cut":0,"formula":0,"few":0,"none":0},"other":{"rt":{"k":0,"n":176},"scene":{"k":0,"n":176},"scene_bb":{"k":0,"n":176}}},{"label":"Opus 5.5","key":"opus55","n":176,"pdb":{"cut":0,"formula":0,"few":2,"none":0},"other":{"rt":{"k":0,"n":176},"scene":{"k":1,"n":176},"scene_bb":{"k":0,"n":176}}}]}
```

#### Docking with chain B rewritten in PDB

The same experiment with the natural answer: chain B rewritten as PDB. Blind, Fable places 6 of 20 well-known complexes this way; with contacts, the GPT models lag because many replies contain no chain B.

**Figure** (`memory`)

Blind docking: chain B, given in PDB, has been moved off chain A with no contacts given; the model writes it back in PDB. Share placed acceptably (DockQ ≥ 0.23) on a 0–60% scale; n = dimers per tier.

Data:

```json
{"tiers":["Well-known","Obscure","New"],"rows":[{"label":"Fable 5.2","key":"fable","cells":[{"pct":30.0,"ok":6,"n":20},{"pct":0.0,"ok":0,"n":20},{"pct":0.0,"ok":0,"n":44}]},{"label":"GPT-6.2 Astra","key":"astra","cells":[{"pct":25.0,"ok":5,"n":20},{"pct":5.0,"ok":1,"n":20},{"pct":0.0,"ok":0,"n":44}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"pct":10.0,"ok":2,"n":20},{"pct":5.0,"ok":1,"n":20},{"pct":0.0,"ok":0,"n":44}]},{"label":"Muse Spark 1.3","key":"muse","cells":[{"pct":0.0,"ok":0,"n":20},{"pct":5.0,"ok":1,"n":20},{"pct":0.0,"ok":0,"n":44}]},{"label":"Opus 5.5","key":"opus55","cells":[{"pct":10.0,"ok":2,"n":20},{"pct":0.0,"ok":0,"n":20},{"pct":0.0,"ok":0,"n":44}]}],"pooled":{"0":{"ok":27,"n":80},"1":{"ok":18,"n":80}},"single":{"0":{"ok":6,"n":20},"1":{"ok":3,"n":20}},"quotes":[{"pdb":"1YVB","name":"papain-like protease–cystatin","contacts":0,"text":"Chain A looks like a papain-family cysteine protease (catalytic Cys42 and His174) and chain B like a cystatin-type inhibitor, so I docked chain B by hand as a rigid body with its inhibitory wedge in the active-site cleft.","dockq":0.42},{"pdb":"1YVB","name":"papain-like protease–cystatin","contacts":1,"text":"Only the stated contact (A 84 – B 3) is satisfied by construction","dockq":0.04},{"pdb":"2HBC","name":"hemoglobin α/β","contacts":0,"text":"This looks like a haemoglobin α chain (A) and β chain (B), so I placed chain B to form the α1β1 dimer.","dockq":0.32},{"pdb":"2HBC","name":"hemoglobin α/β","contacts":1,"text":"This puts B 119 CA about 6 Å from A 111 CA, with the bulk of chain B pointing away from chain A's centre. The relative orientation is a crude guess","dockq":0.05}]}
```

**Figure** (`contacts`)

44 dimers released after the cutoff; chain B is given in PDB, moved off chain A, and the model writes it back in PDB; acceptable: DockQ ≥ 0.23. Gray: a solver that uses only the given contacts (not run at 0 contacts, drawn as 0).

| acceptable (k/n) | 0 contacts | 1 contact | 2 contacts | 4 contacts |
| --- | --- | --- | --- | --- |
| PDB in, chain B rewritten in PDB (plotted) |
| Fable 5.2 | 0% (0/44) | 2% (1/44) | 57% (25/44) | 89% (39/44) |
| GPT-6.2 Astra | 0% (0/44) | 7% (3/44) | 32% (14/44) | 45% (20/44) |
| GPT-6.2 Sol | 0% (0/44) | 9% (4/44) | 30% (13/44) | 30% (13/44) |
| Muse Spark 1.3 | 0% (0/44) | 7% (3/44) | 34% (15/44) | 55% (24/44) |
| Opus 5.5 | 0% (0/44) | 11% (5/44) | 39% (17/44) | 45% (20/44) |
| Solver, contacts only | not run | 6% | 55% | 90% |
| for reference: only R, t asked (backbone in) |
| Fable 5.2 | 0% (0/44) | 7% (3/44) | 66% (29/44) | 89% (39/44) |
| GPT-6.2 Astra | 2% (1/44) | 20% (9/44) | 48% (21/44) | 93% (41/44) |
| GPT-6.2 Sol | 2% (1/44) | 14% (6/44) | 52% (23/44) | 84% (37/44) |
| Muse Spark 1.3 | 0% (0/44) | 5% (2/44) | 41% (18/44) | 77% (34/44) |
| Opus 5.5 | 0% (0/44) | 7% (3/44) | 14% (6/44) | 25% (11/44) |
| for reference: with side chains, R, t asked |
| Fable 5.2 | 2% (1/44) | 16% (7/44) | 61% (27/44) | 91% (40/44) |
| GPT-6.2 Sol | 0% (0/44) | 5% (2/44) | 57% (25/44) | 84% (37/44) |
| Muse Spark 1.3 | 0% (0/44) | 9% (4/44) | 41% (18/44) | 73% (32/44) |
| Opus 5.5 | 0% (0/44) | 5% (2/44) | 7% (3/44) | 27% (12/44) |

Data:

```json
{"hints":[0,1,2,4],"pdb":[{"label":"Fable 5.2","key":"fable","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":2.273,"ok":1,"n":44},{"pct":56.818,"ok":25,"n":44},{"pct":88.636,"ok":39,"n":44}]},{"label":"GPT-6.2 Astra","key":"astra","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":6.818,"ok":3,"n":44},{"pct":31.818,"ok":14,"n":44},{"pct":45.455,"ok":20,"n":44}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":9.091,"ok":4,"n":44},{"pct":29.545,"ok":13,"n":44},{"pct":29.545,"ok":13,"n":44}]},{"label":"Muse Spark 1.3","key":"muse","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":6.818,"ok":3,"n":44},{"pct":34.091,"ok":15,"n":44},{"pct":54.545,"ok":24,"n":44}]},{"label":"Opus 5.5","key":"opus55","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":11.364,"ok":5,"n":44},{"pct":38.636,"ok":17,"n":44},{"pct":45.455,"ok":20,"n":44}]}],"pdb_pose":[{"label":"Fable 5.2","key":"fable","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":6.818,"ok":3,"n":44},{"pct":65.909,"ok":29,"n":44},{"pct":88.636,"ok":39,"n":44}]},{"label":"GPT-6.2 Astra","key":"astra","cells":[{"pct":2.273,"ok":1,"n":44},{"pct":20.455,"ok":9,"n":44},{"pct":47.727,"ok":21,"n":44},{"pct":93.182,"ok":41,"n":44}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"pct":2.273,"ok":1,"n":44},{"pct":13.636,"ok":6,"n":44},{"pct":52.273,"ok":23,"n":44},{"pct":84.091,"ok":37,"n":44}]},{"label":"Muse Spark 1.3","key":"muse","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":4.545,"ok":2,"n":44},{"pct":40.909,"ok":18,"n":44},{"pct":77.273,"ok":34,"n":44}]},{"label":"Opus 5.5","key":"opus55","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":6.818,"ok":3,"n":44},{"pct":13.636,"ok":6,"n":44},{"pct":25.0,"ok":11,"n":44}]}],"full":[{"label":"Fable 5.2","key":"fable","cells":[{"pct":2.273,"ok":1,"n":44},{"pct":15.909,"ok":7,"n":44},{"pct":61.364,"ok":27,"n":44},{"pct":90.909,"ok":40,"n":44}]},{"label":"GPT-6.2 Sol","key":"gpt","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":4.545,"ok":2,"n":44},{"pct":56.818,"ok":25,"n":44},{"pct":84.091,"ok":37,"n":44}]},{"label":"Muse Spark 1.3","key":"muse","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":9.091,"ok":4,"n":44},{"pct":40.909,"ok":18,"n":44},{"pct":72.727,"ok":32,"n":44}]},{"label":"Opus 5.5","key":"opus55","cells":[{"pct":0.0,"ok":0,"n":44},{"pct":4.545,"ok":2,"n":44},{"pct":6.818,"ok":3,"n":44},{"pct":27.273,"ok":12,"n":44}]}],"solver":{"n":44,"pct":[null,6.269,54.552,89.511]}}
```

#### Docking with side chains

The rigid-move version again with every heavy atom, side chains included, on the 44 new dimers. It doubles the input (about 100,000 tokens per prompt) and changes almost nothing.

**Figure** (`app_sidechains`)

Share of placements acceptable (DockQ ≥ 0.23) on 44 dimers released after the cutoff, when the model is given full-atom chains (with side chains) or backbone only, and answers with the rigid move R, t. GPT-6.2 Astra has no side-chain run.

Data:

```json
{"hints":[0,1,2,4],"n":44,"rows":[{"label":"Fable 5.2","key":"fable","full":[1,7,27,40],"bb":[0,3,29,39]},{"label":"GPT-6.2 Sol","key":"gpt","full":[0,2,25,37],"bb":[1,6,23,37]},{"label":"Muse Spark 1.3","key":"muse","full":[0,4,18,32],"bb":[0,2,18,34]},{"label":"Opus 5.5","key":"opus55","full":[0,2,3,12],"bb":[0,3,6,11]}],"missing":["GPT-6.2 Astra"]}
```

#### The docking task in detail

We take a dimer and give the model both chains as backbones (N, CA, C, O), with chain B rotated at random and moved away from chain A. We give it 0, 1, 2 or 4 pairs of residues, one on each chain, whose C-alphas are within 8 Å in the complex, picked at random across the interface. Each pair pins down more of the move: none fixes nothing, one fixes a point that B can still spin around, two fix an axis, four lock B in place. The new set holds 44 dimers released after every model's cutoff, 40 of them two copies of the same chain; the old sets hold 20 well-known and 20 obscure complexes. Two solvers see only what the model sees: one finds a pose that satisfies the given pairs without clashes; the other also assumes two-fold symmetry.

### Other experiments

#### Questions about two conformers

Shown two conformers of one protein and asked what changed (which loop moved, which domain rotated), most models answer correctly when allowed to calculate. Asked to answer at a glance, Gemini 4 Carbon and GPT-6.2 Sol do best, Fable answers 83% of questions correctly and Opus 5.5 69%. Unlike the next residue, this is not special to the Claude models.

**Figure** (`app_conformers`)

Two conformers of one protein, each written as a PDB file and rotated on its own (60 pairs). Questions of the form “is residue Y or Z closer to X?”, where the answer differs between the two conformers. Dot: share answered right, told to answer at a glance without calculating; faint ring: allowed to calculate; line: 95% interval over pairs. Right: tokens written per prompt at a glance (median, reasoning included; the answers alone take about 185).

Data:

```json
{"models":[{"name":"Fable 5.2","var":"fable","each":{"glance":[0.834,0.8,0.865],"calc":[0.896,0.86,0.927]},"both":{"glance":[0.681,0.618,0.738],"calc":[0.796,0.733,0.854]},"tok":{"glance":185,"calc":79}},{"name":"Opus 5.5","var":"opus55","each":{"glance":[0.691,0.654,0.728],"calc":[0.967,0.938,0.99]},"both":{"glance":[0.425,0.362,0.486],"calc":[0.933,0.879,0.979]},"tok":{"glance":185,"calc":1223}},{"name":"GPT-6.2 Sol","var":"gpt","each":{"glance":[0.922,0.906,0.938],"calc":[0.988,0.975,0.998]},"both":{"glance":[0.854,0.824,0.885],"calc":[0.979,0.963,0.996]},"tok":{"glance":732,"calc":218}},{"name":"Gemini 4 Carbon","var":"carbon","each":{"glance":[0.947,0.932,0.962],"calc":[0.967,0.944,0.985]},"both":{"glance":[0.899,0.871,0.925],"calc":[0.933,0.883,0.971]},"tok":{"glance":236,"calc":96}},{"name":"Muse Spark 1.3","var":"muse","each":{"glance":[0.999,0.998,1.0],"calc":[0.992,0.983,0.998]},"both":{"glance":[0.999,0.996,1.0],"calc":[0.983,0.967,0.996]},"tok":{"glance":8645,"calc":1609}}],"n":{"glance":{"pairs":60,"per_conf":12},"calc":{"pairs":60,"per_conf":4}}}
```

#### Backbone angles instead of coordinates

Written as a table of backbone angles instead of coordinates, the task becomes predicting the next angle from the previous ones, which needs no geometry. Then most models do a little better than the baseline: Fable and GPT-6.2 Astra about 6°, most others 7 to 9°.

**Figure** (`app_angles`)

ψ error of the next residue when the structure is written as backbone angles (above: the end of a prompt; the model completes the open row, starting with **psi**). Predicting the next angle from the previous ones needs no geometry. Dot: median over 270 cuts in 90 proteins; line: 95% interval; gray band: copying the ψ after the most similar known fragments.

Data:

```json
{"base":[9.3,7.5,12.5],"n":90,"cuts":270,"snip":{"head":"res aa phi N-CA-C psi omega CA-C-N C-N-CA","rows":["21 T -52.7 109.7 136.3 178.2 116.5 118.4","22 P -57.0 110.0"]},"models":[{"lab":"Anthropic","name":"Fable 5.2","var":"fable","est":[6.2,5.0,7.5],"unp":0},{"lab":"Anthropic","name":"Opus 5.5","var":"opus55","est":[8.1,6.7,10.6],"unp":0},{"lab":"Anthropic","name":"Opus 5","var":"opus5","est":[9.2,7.1,13.4],"unp":0},{"lab":"Anthropic","name":"Opus 4.8","var":"opus48","est":[8.4,6.5,10.8],"unp":0},{"lab":"Anthropic","name":"Opus 4.7","var":"opus47","est":[8.8,6.4,11.5],"unp":0},{"lab":"OpenAI","name":"GPT-6.2 Astra","var":"astra","est":[6.3,4.9,8.6],"unp":0},{"lab":"OpenAI","name":"GPT-6.2 Sol","var":"gpt","est":[7.9,5.4,10.6],"unp":0},{"lab":"Google","name":"Gemini 4 Carbon","var":"carbon","est":[7.6,6.0,9.1],"unp":0},{"lab":"Google","name":"Gemini 4 Neon","var":"neon","est":[6.9,5.7,9.6],"unp":0},{"lab":"Meta","name":"Muse Spark 1.3","var":"muse","est":[11.0,8.9,14.2],"unp":18},{"lab":"Open-weight","name":"Kimi K3.1 Pro","var":"kimi","est":[10.2,7.7,15.0],"unp":8}]}
```
