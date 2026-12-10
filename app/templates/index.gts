import IconsGithub from 'ember-ui/components/icons/github';
import IconsLinkedin from 'ember-ui/components/icons/linkedin';
<template>
  <main class="text-size-lg flex center-x">
    <section class="max-w-80">
      <div class="flex gap-4 my-4 mx-6">
        <picture class="">
          <img
            class="avatar size-xxl max-w-80"
            src="/images/profile.png"
            alt="Gerrit Sommer"
          />
        </picture>

        <a
          href="https://github.com/GerritSommer"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile of Gerrit Sommer"
        >
          <IconsGithub width="1.5em" height="1.5em" />
        </a>
        <a
          href="https://de.linkedin.com/in/gerrit-sommer-382074ba"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile of Gerrit Sommer"
        >
          <IconsLinkedin width="1.5em" height="1.5em" />
        </a>
      </div>

      <p>
        Hi, I'm Gerrit Sommer, a software engineer based in Hamburg, with a
        focus on frontend engineering and building intuitive web applications.
      </p>

      <p>
        I am currently building on the Falcon console at
        <a href="#" class="link">Crowdstrike</a>. A cyber security platform for
        enterprises in the agentic age.
      </p>

      <p>
        Before joining CrowdStrike, I rebuilt the user interface at
        <a href="#" class="link">Staffomatic</a>, a workforce management
        platform for shift scheduling, absence management and time tracking.

      </p>

      <p>
        My journey into software engineering began at metrigo, a real-time
        advertising platform that was acquired by Zalando and later became its
        <a href="https://engineering.zalando.com/tags/adtech.html" class="link">
          Adtech lab
        </a>.
      </p>
    </section>
  </main>
</template>
