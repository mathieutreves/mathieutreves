<p>
<a href="https://trevesmathieu.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" alt="Mathieu Treves" width="236">
  </picture>
</a>
</p>

Computer engineer in Saint-Vincent, Valle d'Aosta, Italy. I develop radar firmware at GPS Standard, and I design, build and run [Adret](https://adret.it), a hiking platform for Italy.

**[trevesmathieu.com](https://trevesmathieu.com)** · [Projects](https://trevesmathieu.com/projects) · [Work](https://trevesmathieu.com/work) · [LinkedIn](https://www.linkedin.com/in/mathieu-treves) · [Email](mailto:mathieutreves@gmail.com)

<a href="https://adret.it">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/adret-dark.webp">
    <img src="assets/adret-light.webp" alt="Adret: mountain data from many sources, on one map. The 3D map on a computer, and a trail with its walking time and avalanche danger on a phone." width="100%">
  </picture>
</a>

## Adret

Adret shows trails and the conditions along them on one map: weather and radar, avalanche bulletins, civil-protection alerts, snow cover, webcams and live stations. It plans routes over several days, gives walking times that adapt to your own hikes, and records and navigates offline. It is in open beta on the web, Android and iOS, in eight languages.

I am its only developer, from the geodata pipeline to the store listings. It is built with TypeScript, React, MapLibre, Node.js, PostGIS, Python, Kotlin and Swift, with self-hosted maps, routing and search.

**[adret.it](https://adret.it)** · [Google Play](https://play.google.com/store/apps/details?id=it.adret.app) · [TestFlight](https://testflight.apple.com/join/Z26q1swz) · [Status](https://status.adret.it) · [Architecture](https://trevesmathieu.com/projects/adret)

The main repository is private. These parts are open source:

- **[valhalla-wasm](https://github.com/adret-maps/valhalla-wasm)**: the Valhalla routing engine compiled to WebAssembly, for offline routing in browsers, Web Workers and Node.
- **[hiking-time](https://github.com/adret-maps/hiking-time)**: a preprint on personalising walking-time estimates, studied on 13,462 recorded hikes, with its data and reproducible analysis. [doi:10.5281/zenodo.25733955](https://doi.org/10.5281/zenodo.25733955)

## Work

Since 2020 I have worked at GPS Standard on perimeter security systems:

- **Firmware** for a 77 GHz radar and a buried-cable sensor, in C on DSP, ARM and C2000 cores
- **Software** to configure and monitor the radar, and to reach it remotely, in C# and .NET
- **Analysis** in Python: Kalman-filter tracking, and models that tell people, animals and vehicles apart

## Also

- **[pagedate](https://github.com/mathieutreves/pagedate)**: a library and browser extension that finds when a web page was published, whether it has changed since, and how far to trust the date.
- **[PROMET&O](https://trevesmathieu.com/projects/masters-thesis)**: my Master's thesis at Politecnico di Torino (Computer Engineering, Cybersecurity), a sensor platform rebuilt around one identity service and a dynamic API gateway.

[All projects](https://trevesmathieu.com/projects)
