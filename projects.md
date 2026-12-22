---
route: projects
layout: page
permalink: /builds/
title: Builds
subtitle: Small tools, demos, and data visualizations you can open.
full-width: true
---

<div class="builds-page">

<section class="builds-group" id="technical-projects">
  <h2>Technical projects</h2>
  <div class="project-card-grid">
  <!-- Technical Projects -->
  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://github.com/cynthialmy/build-in-public-automate" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/bip-cli.png' | relative_url }}" alt="bip command list in a terminal" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>bip: Build in Public CLI</h3>
        <p class="project-card-subtitle">npm i -g build-in-public</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        A CLI that turns your git commits into posts for X, LinkedIn, Reddit, and HackerNews. It drafts with the coding agent you already use and learns from your edits. It passed 1,000 npm downloads in the three days after launch, with ten releases that week driven by user feedback.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://semantic-layer-demo.streamlit.app/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/metric-trust-explorer.png' | relative_url }}" alt="Metric Trust Explorer" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Metric Trust Explorer</h3>
        <p class="project-card-subtitle">semantic-layer-demo</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        A semantic layer demo showing why defining metrics once matters at enterprise scale. Visualizes how different source systems compute the same procurement metrics differently.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/icon-studio/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/icon-studio.png' | relative_url }}" alt="Icon Studio" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Icon Studio</h3>
        <p class="project-card-subtitle">icon-studio</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        Generates iOS and Android app icons from an app name. The same name always produces the same design. Preview variants, then export production-ready PNGs.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/course-website-design/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/course-design.png' | relative_url }}" alt="Educational Platform Redesign" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Educational Platform Redesign</h3>
        <p class="project-card-subtitle">course-website-design</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        A restyle of the CS 7450 course website at Georgia Tech, used as a sandbox for trying ideas in D3.js.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/d3-scrollama/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/scrollytelling.jpeg' | relative_url }}" alt="Interactive Scrollytelling" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Interactive Scrollytelling</h3>
        <p class="project-card-subtitle">d3-scrollama</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        A scroll-driven data story built with D3 and Scrollama. The charts change as you read down the page.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://github.com/cynthialmy/bridge-dash?tab=readme-ov-file#demo" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/bridge-dash.png' | relative_url }}" alt="Infrastructure Insights" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Infrastructure Insights</h3>
        <p class="project-card-subtitle">bridge-dash</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        An interactive dashboard of bridge locations, traffic, and condition ratings, with filters by type and age and a map of where poor-condition bridges cluster.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/imba-habit/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/dopamine-box.png' | relative_url }}" alt="Dopamine Box" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Dopamine Box</h3>
        <p class="project-card-subtitle">Logging Joyful Moments</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        Log daily activities and moods with Imba (a language that compiles to JavaScript). Explore on GitHub.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/d3-Interaction/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/Engaging-Data-Charts.png' | relative_url }}" alt="Interactive Data Charts" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Interactive Data Charts</h3>
        <p class="project-card-subtitle">d3-Interaction</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        D3 charts with tooltips, linked highlighting, brushing and linking across charts, and a dropdown that changes what an axis shows.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="technical-projects">
    <a class="project-card-link" href="https://cynthialmy.github.io/simple-d3-charts/" target="_blank" rel="noopener">
      <img src="{{ '/assets/img/Back-to-Basics.png' | relative_url }}" alt="Back to Basics" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Back to Basics</h3>
        <p class="project-card-subtitle">simple-d3-charts</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.technical-projects.color | default: '#008a5c' }};">{{ site.portfolio_types.technical-projects.label | default: 'Technical Projects' }}</span>
      <p class="project-card-excerpt">
        Four basic D3.js charts built from scratch, as a reference for the fundamentals.
      </p>
    </a>
  </article>
  </div>
</section>

<section class="builds-group" id="research-analysis">
  <h2>Research &amp; analysis</h2>
  <div class="project-card-grid">
  <article class="project-card" data-project-type="research-analysis">
    <a class="project-card-link" href="{{ '/resources/2017-POSTER-FYP.pdf' | relative_url }}" target="_blank" rel="noopener">
      <img src="https://img.youtube.com/vi/xRT6hPYlndc/0.jpg" alt="City-Scale Infrastructure Intelligence" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>City-Scale Infrastructure Intelligence</h3>
        <p class="project-card-subtitle">Advanced Infrastructure Analysis</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.research-analysis.color | default: '#6b7280' }};">{{ site.portfolio_types.research-analysis.label | default: 'Research & Analysis' }}</span>
      <p class="project-card-excerpt">
        Predictive maintenance analysis for city infrastructure. Final list, 2017 HKUST President's Cup.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="research-analysis">
    <a class="project-card-link" href="https://github.com/cynthialmy/Sentiment-Analysis-with-Scikit-learn" target="_blank" rel="noopener">
      <img src="https://img.youtube.com/vi/ywkblnkrr2k/0.jpg" alt="Sentiment Analysis Workshop" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Sentiment Analysis Workshop</h3>
        <p class="project-card-subtitle">Python & Machine Learning</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.research-analysis.color | default: '#6b7280' }};">{{ site.portfolio_types.research-analysis.label | default: 'Research & Analysis' }}</span>
      <p class="project-card-excerpt">
        A hands-on workshop on classifying sentiment in text with scikit-learn and NLTK, made for the Data Visualization Lab at Georgia Tech.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="research-analysis">
    <a class="project-card-link" href="https://github.com/cynthialmy/Geospatial_Analysis_for_Yelp_User_Behaviour/blob/main/team010poster.pdf" target="_blank" rel="noopener">
      <img src="https://img.youtube.com/vi/0bh1kNOlYd8/0.jpg" alt="Geospatial Analysis of Yelp User Behavior" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Geospatial Analysis of Yelp User Behavior</h3>
        <p class="project-card-subtitle">Data Analysis & Visualization</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.research-analysis.color | default: '#6b7280' }};">{{ site.portfolio_types.research-analysis.label | default: 'Research & Analysis' }}</span>
      <p class="project-card-excerpt">
        Maps Yelp user behavior across locations to show where customer preferences and habits differ.
      </p>
    </a>
  </article>

  <article class="project-card" data-project-type="research-analysis">
    <a class="project-card-link" href="{{ '/resources/2015-poster-president-cup.pdf' | relative_url }}" target="_blank" rel="noopener">
      <img src="https://img.youtube.com/vi/c284vsNPz00/0.jpg" alt="Real-time Display for Machine Status" class="project-card-thumbnail" loading="lazy">
      <div class="project-card-header">
        <h3>Real-time Display for Machine Status</h3>
        <p class="project-card-subtitle">IoT Solutions</p>
      </div>
      <span class="project-type-badge" style="--badge-color: {{ site.portfolio_types.research-analysis.color | default: '#6b7280' }};">{{ site.portfolio_types.research-analysis.label | default: 'Research & Analysis' }}</span>
      <p class="project-card-excerpt">
        An IoT display showing which shared machines are free in real time, so public facilities get used more efficiently. Gold Award, 2015 HKUST President's Cup.
      </p>
    </a>
  </article>
  </div>
</section>

<p>More on <a href="https://github.com/cynthialmy" target="_blank" rel="noopener">GitHub</a>, or back to <a href="{{ '/' | relative_url }}">Work</a>.</p>

</div>
