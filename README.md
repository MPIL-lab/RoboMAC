<a href="https://robomac-benchmark.org/"><img src="assets/robomac.png" width="100%" alt="RoboMAC — A real-robot benchmark for action-conditioned world models"></a>

<p align="center">
  <a href="https://robomac-benchmark.org/"><strong>Website</strong></a> ·
  <a href="https://robomac-benchmark.org/RoboMAC.pdf"><strong>Paper</strong></a> ·
  <a href="https://robomac-benchmark.org/explore/"><strong>Demos</strong></a> ·
  <a href="https://robomac-benchmark.org/docs/"><strong>Data guide</strong></a>
</p>

## One state. Twenty actions.

The goal is to place the front mug on the turntable. **Given the same starting scene and three different action sequences, can a world model predict all three outcomes?**

[![Three real executions from the same setup. The robot lifts the mug directly, carries it in a wide arc, or misses the grasp.](assets/actions.webp)](https://robomac-benchmark.org/#overview)

For each of **594 initial setups**, RoboMAC records a real robot executing **20 action sequences**. Each set contains 16 successes and 4 failures. That gives **11,880 trajectories** across 25 sites and 126 tasks, including 60 with moving targets.

## Beyond RGB

The wrist camera shows the gripper closing around a USB drive. The tactile views reveal the contact pattern on each fingertip.

[![The robot grasps a USB drive and releases it into a moving pen holder. Top row shows front RGB, wrist RGB and depth. Bottom row shows thermal and the two tactile views.](assets/sensors.webp)](https://robomac-benchmark.org/#contact)

RoboMAC also records side views, audio and robot state. [Browse recordings](https://robomac-benchmark.org/explore/) or [compare 20 gripper paths](https://robomac-benchmark.org/docs/).

## Try the mug example

**Full dataset coming soon.** [Download the sample ZIP](https://robomac-benchmark.org/data/RoboMAC-sample.zip) and unzip it. From the extracted folder, run the following code to find when the gripper first reaches its smallest opening during the direct lift.

```python
import json
from pathlib import Path

run = json.loads(Path("data/T042-1.json").read_text())
gap = min(run["opening"])
frame = run["opening"].index(gap)
time = frame / run["fps"]
print(f"{time:.2f} s, {gap * 1000:.1f} mm")
```

The output is `3.80 s, 2.7 mm`. [Watch the grasp from the wrist camera](https://robomac-benchmark.org/media/T042-1-wrist.mp4#t=3.8).

## Evaluation

| Task | Objective |
| --- | --- |
| [Prediction](https://robomac-benchmark.org/benchmark/#prediction) | Predict how the robot and objects move given the initial state and an action sequence. |
| [Policy evaluation](https://robomac-benchmark.org/benchmark/#policy-evaluation) | Rank eight policies by how often they succeed on the real robot. |
| [Action selection](https://robomac-benchmark.org/benchmark/#action-selection) | Pick the one successful sequence from five that start in the same state. |
| [Vision and touch](https://robomac-benchmark.org/benchmark/#vision-and-touch) | Predict what the camera and fingertip sensors will record during manipulation. |

## Citation

[RoboMAC: A Large Real-Robot Multimodal Benchmark for Action-Conditioned World Models](https://robomac-benchmark.org/paper/)<br>
Qiuchi Xiang, Yu Xue, Xiaofei Hui, Haoxuan Qu, Hossein Rahmani, Jun Liu<br>
[MPIL Lab](https://mpil-lab.github.io/lab-webpage/), Lancaster University

<details>
<summary>BibTeX</summary>

```bibtex
@unpublished{xiang2026robomac,
  title = {{RoboMAC}: A Large Real-Robot Multimodal Benchmark
           for Action-Conditioned World Models},
  author = {Xiang, Qiuchi and Xue, Yu and Hui, Xiaofei and
            Qu, Haoxuan and Rahmani, Hossein and Liu, Jun},
  note = {Preprint},
  year = {2026}
}
```

</details>
